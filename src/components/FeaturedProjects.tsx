import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import VistasLogo from './VistasLogo';
import CicloLogo from './CicloLogo';
import { campanhaDo } from '../data/campanhas';

interface FeaturedProject {
  id: number;
  name: string;
  location: string;
  status: string;
  description: string;
  image: string;
  video?: string;
  videoPoster?: string;
  slug?: string;
  website?: string;
  logo?: string;
  highlights: string[];
}

const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    name: 'Esplanada Jaú',
    location: 'Jaú, SP',
    status: 'Em Obras',
    description: 'Espaços exclusivos pensados para você. Ambientes entregues equipados e decorados, com lazer completo.',
    image: '/RB2_Esplanada_Fachada_R02.jpg?v=1',
    video: '/videos/esplanada-obras.mp4',
    videoPoster: '/videos/esplanada-obras-poster.jpg',
    slug: 'esplanada-jau',
    website: 'https://www.esplanadajau.com.br',
    logo: '/logos/esplanada.webp',
    highlights: ['Coworking', 'Academia', 'Piscina', 'Minimercado', 'Salão de Festas', 'Espaço Pet']
  },
  {
    id: 2,
    name: 'Vistas Joanópolis',
    location: 'Joanópolis, SP',
    status: 'Breve Lançamento',
    description: 'Um endereço para respirar. Lotes de 1.000 a 3.000 m² à beira da represa Jaguari.',
    image: 'https://static.wixstatic.com/media/028729_46a7487bb5f04ac49b17283ca9e00674~mv2.jpg/v1/fill/w_800,h_600,al_c,q_85,usm_0.66_1.00_0.01/028729_46a7487bb5f04ac49b17283ca9e00674~mv2.jpg',
    slug: 'vistas-joanopolis',
    website: 'https://www.vistasjoanopolis.com.br',
    logo: 'https://static.wixstatic.com/media/028729_2f550e2e9af64330a8d26a15e4c57c78~mv2.png',
    highlights: ['Clube Náutico', 'Heliponto', 'Spa e Wellness', 'Beach Tennis']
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

const SLIDE_DURATION = 5000;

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
  const campanha = campanhaDo(currentProject.slug);

  return (
    <section
      className="relative min-h-[calc(100svh-5rem)] lg:h-[calc(100svh-5rem)] lg:min-h-[560px] lg:max-h-[860px] bg-slate-950 overflow-hidden"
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
        .r2m-fadeup { opacity: 0; animation: r2m-fadeup .8s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .r2m-kb, .r2m-fadeup { animation: none !important; opacity: 1 !important; }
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
            {project.video ? (
              <video
                src={project.video}
                poster={project.videoPoster ?? project.image}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={`${project.name} - vídeo das obras`}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <img
                key={index === currentSlide ? `kb-${currentSlide}` : `still-${index}`}
                src={project.image}
                alt={`${project.name} - ${project.description}`}
                className="r2m-kb w-full h-full object-cover object-center"
                style={index === currentSlide ? { animation: `r2m-kenburns ${SLIDE_DURATION + 1500}ms ease-out forwards` } : undefined}
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/60 to-transparent" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 min-h-[calc(100svh-5rem)] lg:min-h-0 lg:h-full flex items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full pt-6 pb-16 lg:py-0 lg:pb-16">
          <div key={currentSlide} className="max-w-2xl lg:max-w-3xl [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]">
            {campanha ? (
              <div className="r2m-fadeup mb-5" style={{ animationDelay: '100ms' }}>
                <div className="flex items-center gap-2 mb-3 xl:hidden">
                  <img src={campanha.selos[0].src} alt={campanha.selos[0].alt} className="h-16 md:h-24 w-auto drop-shadow-xl" />
                  {campanha.selos.slice(1).map((selo) => (
                    <img key={selo.src} src={selo.src} alt={selo.alt} className="h-10 md:h-14 w-auto drop-shadow-xl" />
                  ))}
                </div>
                <span className="text-sm md:text-base font-semibold text-amber-300">
                  {campanha.titulo} {campanha.subtitulo}
                </span>
              </div>
            ) : (
              <div className="r2m-fadeup flex items-center gap-3 mb-6" style={{ animationDelay: '100ms' }}>
                <span className="h-px w-10 bg-emerald-400" />
                <span className="uppercase tracking-[0.25em] text-xs md:text-sm font-semibold text-emerald-300">
                  {currentProject.status}
                </span>
              </div>
            )}

            <div className="r2m-fadeup" style={{ animationDelay: '200ms' }}>
              {currentProject.id === 2 ? (
                <VistasLogo className="mb-6" variant="light" />
              ) : currentProject.id === 3 ? (
                <CicloLogo className="h-14 md:h-20 w-auto mb-6 object-contain drop-shadow-lg" variant="light" />
              ) : (
                <img
                  src={currentProject.logo}
                  alt={`${currentProject.name} Logo`}
                  className={`${campanha ? 'h-14 mb-3' : 'h-20 mb-6'} md:h-28 md:mb-6 w-auto object-contain drop-shadow-lg`}
                />
              )}
            </div>

            <div className="r2m-fadeup flex items-center gap-2 text-slate-300 mb-4" style={{ animationDelay: '300ms' }}>
              <MapPin className="h-4 w-4 text-emerald-400" />
              <span className="text-sm md:text-base tracking-wide">{currentProject.location}</span>
            </div>

            <p className={`r2m-fadeup text-lg md:text-2xl text-white/90 font-light leading-relaxed mb-7 ${campanha ? 'hidden sm:block' : ''}`} style={{ animationDelay: '380ms' }}>
              {currentProject.description}
            </p>

{campanha ? (
              <div className="r2m-fadeup grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3 mb-5 md:mb-8 max-w-2xl" style={{ animationDelay: '460ms' }}>
                {campanha.condicoes.slice(0, 4).map((c, index) => (
                  <div key={index} className="rounded-lg border border-orange-400/60 bg-slate-950/50 backdrop-blur-sm px-3 py-2">
                    <div className="text-[11px] leading-tight text-slate-300">{c.rotulo}</div>
                    <div className="text-sm md:text-base font-extrabold text-orange-400 leading-tight whitespace-nowrap">{c.valor}</div>
                  </div>
                ))}
              </div>
            ) : (
            <ul className="r2m-fadeup flex flex-wrap gap-x-5 gap-y-2 mb-9 text-sm text-slate-200" style={{ animationDelay: '460ms' }}>
              {currentProject.highlights.slice(0, 4).map((highlight, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {highlight}
                </li>
              ))}
            </ul>
            )}

            <div className="r2m-fadeup flex flex-wrap gap-2 md:gap-3" style={{ animationDelay: '540ms' }}>
              {campanha && (
                <a
                  href={campanha.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-400 hover:brightness-110 text-slate-950 px-5 md:px-6 py-3 rounded-full text-sm md:text-base font-bold transition-all duration-300 shadow-lg shadow-orange-900/40"
                >
                  <span>{campanha.ctaTexto}</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              )}
              {currentProject.slug && (
                <Link
                  to={`/projeto/${currentProject.slug}`}
                  className={`group inline-flex items-center gap-2 px-5 md:px-6 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 ${
                    campanha
                      ? 'border border-white/40 hover:border-white hover:bg-white/10 text-white'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-900/30'
                  }`}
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
                  className="inline-flex items-center gap-2 border border-white/40 hover:border-white hover:bg-white/10 text-white px-5 md:px-6 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300"
                >
                  <span>Site oficial</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
          {campanha && (
            <p className="r2m-fadeup mt-4 md:mt-6 max-w-xl text-[10px] md:text-[11px] leading-snug text-slate-400" style={{ animationDelay: '620ms' }}>
              {campanha.observacao}
            </p>
          )}
        </div>
      </div>

      {campanha && (
        <div key={`selos-${currentSlide}`} className="hidden xl:flex absolute right-[7%] top-1/2 -translate-y-1/2 z-10 flex-col items-center">
          <img
            src={campanha.selos[0].src}
            alt={campanha.selos[0].alt}
            className="r2m-fadeup w-[min(24vw,360px)] drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
            style={{ animationDelay: '250ms' }}
          />
          <div className="flex items-center gap-5 -mt-4">
            {campanha.selos.slice(1).map((selo, i) => (
              <img
                key={selo.src}
                src={selo.src}
                alt={selo.alt}
                className="r2m-fadeup w-[min(9vw,130px)] drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
                style={{ animationDelay: `${450 + i * 120}ms` }}
              />
            ))}
          </div>
        </div>
      )}

      {total > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="hidden min-[1400px]:block absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 border border-white/20"
            aria-label="Anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="hidden min-[1400px]:block absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 border border-white/20"
            aria-label="Próximo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
            {featuredProjects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'w-12 bg-emerald-500' : 'w-2 bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Ver ${project.name}`}
                aria-current={index === currentSlide}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
