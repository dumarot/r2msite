import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import VistasLogo from './VistasLogo';
import CicloLogo from './CicloLogo';

const featuredProjects = [
  // TEMPORARIAMENTE REMOVIDO - Vistas Joanópolis
  // Para reativar, descomentar o bloco abaixo
  /*
  {
    id: 2,
    name: 'Vistas Joanópolis',
    location: 'Joanópolis, SP',
    status: 'Lançamento',
    description: 'Um endereço para respirar. Lotes exclusivos de 1.000 a 3.000 m² em harmonia com a natureza.',
    image: 'https://static.wixstatic.com/media/028729_46a7487bb5f04ac49b17283ca9e00674~mv2.jpg/v1/fill/w_800,h_600,al_c,q_85,usm_0.66_1.00_0.01/028729_46a7487bb5f04ac49b17283ca9e00674~mv2.jpg',
    website: 'https://www.vistasjoanopolis.com.br',
    logo: 'https://static.wixstatic.com/media/028729_2f550e2e9af64330a8d26a15e4c57c78~mv2.png',
    highlights: ['Clube Náutico', 'Heliponto', 'Spa & Wellness', 'Beach Tennis', 'Marina Privativa', 'Segurança 24h']
  },
  */
  {
    id: 1,
    name: 'Esplanada Jaú',
    location: 'Jaú, SP',
    status: 'Em Obras',
    description: 'Espaços exclusivos pensados para você. Ambientes entregues equipados e decorados, com lazer completo.',
    image: '/RB2_Esplanada_Fachada_R02.jpg?v=1',
    slug: 'esplanada-jau',
    website: 'https://www.esplanadajau.com.br',
    logo: '/logos/esplanada.webp',
    highlights: ['Coworking', 'Academia', 'Piscina Adulto e Infantil', 'Minimercado', 'Salão de Festas', 'Espaço Pet']
  },
  {
    id: 3,
    name: 'CICLO Viracopos',
    location: 'Campinas, SP',
    status: 'Entregue',
    description: 'Loteamento comercial, industrial e logístico com infraestrutura completa.',
    image: 'https://static.wixstatic.com/media/eb9c0e_a350a94f77fd4fbf95cd663fe3ed3ce1~mv2.jpg/v1/fill/w_1920,h_1080,al_c,q_90,enc_avif,quality_auto/DJI_0600_JPG.jpg',
    slug: 'ciclo-viracopos',
    website: 'https://www.cicloviracopos.com.br',
    logo: 'https://static.wixstatic.com/media/c3ed2f_19ce0e81f3f745ea96f38bdfe0f81e09~mv2.png',
    highlights: ['Infraestrutura Completa', 'Área Verde', 'Tráfego Pesado', 'Rod. Bandeirantes']
  }
];

const SLIDE_DURATION = 6000;

export default function FeaturedProjects() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const total = featuredProjects.length;

  useEffect(() => {
    if (isPaused || total < 2) return;
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % total);
    }, SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [currentSlide, isPaused, total]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % total);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + total) % total);
  const goToSlide = (index: number) => setCurrentSlide(index);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
  };

  const currentProject = featuredProjects[currentSlide];
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      className="relative h-[calc(100svh-5rem)] min-h-[560px] max-h-[860px] bg-slate-950 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carrossel"
    >
      <style>{`
        @keyframes r2m-kenburns { from { transform: scale(1); } to { transform: scale(1.08); } }
        @keyframes r2m-fadeup { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes r2m-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .r2m-fadeup { opacity: 0; animation: r2m-fadeup .8s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .r2m-kb, .r2m-fadeup, .r2m-bar { animation: none !important; opacity: 1 !important; }
        }
      `}</style>

      {/* Imagens */}
      <div className="absolute inset-0">
        {featuredProjects.map((project, index) => (
          <div
            key={project.id}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={index !== currentSlide}
          >
            <img
              key={index === currentSlide ? `kb-${currentSlide}` : `still-${index}`}
              src={project.image}
              alt={`${project.name} - ${project.description}`}
              className="r2m-kb w-full h-full object-cover object-center"
              style={index === currentSlide ? { animation: `r2m-kenburns ${SLIDE_DURATION + 1500}ms ease-out forwards` } : undefined}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full pb-28 md:pb-24">
          <div key={currentSlide} className="max-w-2xl">
            <div className="r2m-fadeup flex items-center gap-3 mb-6" style={{ animationDelay: '100ms' }}>
              <span className="h-px w-10 bg-emerald-400" />
              <span className="uppercase tracking-[0.25em] text-xs md:text-sm font-semibold text-emerald-300">
                {currentProject.status}
              </span>
            </div>

            <div className="r2m-fadeup" style={{ animationDelay: '200ms' }}>
              {currentProject.id === 2 ? (
                <VistasLogo className="mb-6" variant="light" />
              ) : currentProject.id === 3 ? (
                <CicloLogo className="h-14 md:h-20 w-auto mb-6 object-contain drop-shadow-lg" variant="light" />
              ) : (
                <img
                  src={currentProject.logo}
                  alt={`${currentProject.name} Logo`}
                  className="h-20 md:h-28 w-auto mb-6 object-contain drop-shadow-lg"
                />
              )}
            </div>

            <div className="r2m-fadeup flex items-center gap-2 text-slate-300 mb-4" style={{ animationDelay: '300ms' }}>
              <MapPin className="h-4 w-4 text-emerald-400" />
              <span className="text-sm md:text-base tracking-wide">{currentProject.location}</span>
            </div>

            <p className="r2m-fadeup text-lg md:text-2xl text-white/90 font-light leading-relaxed mb-7" style={{ animationDelay: '380ms' }}>
              {currentProject.description}
            </p>

            <ul className="r2m-fadeup flex flex-wrap gap-x-5 gap-y-2 mb-9 text-sm text-slate-200" style={{ animationDelay: '460ms' }}>
              {currentProject.highlights.slice(0, 4).map((highlight, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="r2m-fadeup flex flex-wrap gap-3" style={{ animationDelay: '540ms' }}>
              {currentProject.slug && (
                <Link
                  to={`/projeto/${currentProject.slug}`}
                  className="group inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white px-7 py-3.5 rounded-full font-semibold transition-all duration-300 shadow-lg shadow-emerald-900/30"
                >
                  <span>Conheça o empreendimento</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
              {currentProject.website && (
                <a
                  href={currentProject.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/40 hover:border-white hover:bg-white/10 text-white px-7 py-3.5 rounded-full font-semibold transition-all duration-300"
                >
                  <span>Site oficial</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navegação inferior */}
      {total > 1 && (
        <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-slate-950/40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex items-stretch">
            <div className="flex-1 grid" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
              {featuredProjects.map((project, index) => {
                const active = index === currentSlide;
                return (
                  <button
                    key={project.id}
                    onClick={() => goToSlide(index)}
                    className="relative text-left py-4 md:py-5 pr-4 group"
                    aria-label={`Ver ${project.name}`}
                    aria-current={active}
                  >
                    <span className="absolute top-0 left-0 right-4 h-0.5 bg-white/15 overflow-hidden">
                      {active && (
                        <span
                          key={`bar-${currentSlide}`}
                          className="r2m-bar block h-full w-full bg-emerald-400 origin-left"
                          style={{
                            animation: `r2m-progress ${SLIDE_DURATION}ms linear forwards`,
                            animationPlayState: isPaused ? 'paused' : 'running',
                          }}
                        />
                      )}
                    </span>
                    <span className={`block text-xs font-mono mb-1 transition-colors ${active ? 'text-emerald-300' : 'text-white/40'}`}>
                      {pad(index + 1)}
                    </span>
                    <span className={`block text-sm md:text-base font-semibold truncate transition-colors ${active ? 'text-white' : 'text-white/50 group-hover:text-white/80'}`}>
                      {project.name}
                    </span>
                    <span className="hidden md:block text-xs text-white/40 truncate">{project.location}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-2 pl-6">
              <button
                onClick={prevSlide}
                className="h-11 w-11 flex items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-slate-900 transition-all"
                aria-label="Anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextSlide}
                className="h-11 w-11 flex items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-slate-900 transition-all"
                aria-label="Próximo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
