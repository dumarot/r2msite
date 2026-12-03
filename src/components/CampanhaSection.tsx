import { ArrowRight, BadgePercent, CalendarDays, Coins, CalendarCheck, Wallet } from 'lucide-react';
import type { Campanha } from '../data/campanhas';

const icones = [BadgePercent, CalendarDays, Coins, CalendarCheck, Wallet];

export default function CampanhaSection({ campanha }: { campanha: Campanha }) {
  return (
    <section className="relative overflow-hidden bg-[#0b1f2a] text-white">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-400/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid lg:grid-cols-[1fr_420px] gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-1.5 text-xs md:text-sm font-extrabold uppercase tracking-widest text-slate-950">
            {campanha.selo}
          </span>
          <h2 className="mt-5 text-3xl md:text-5xl font-bold leading-tight">
            {campanha.titulo}
            <span className="block italic bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
              {campanha.subtitulo}
            </span>
          </h2>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {campanha.condicoes.map((c, i) => {
              const Icone = icones[i % icones.length];
              return (
                <div key={i} className="rounded-xl border border-orange-400/60 bg-white/5 p-4 shadow-[0_0_20px_-8px_rgba(251,146,60,0.6)]">
                  <Icone className="h-6 w-6 text-amber-300 mb-2" />
                  <div className="text-xs md:text-sm text-slate-200 leading-snug">{c.rotulo}</div>
                  <div className="text-lg md:text-2xl font-extrabold text-orange-400 leading-tight whitespace-nowrap">{c.valor}</div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {campanha.programas.map((p) => (
              <span key={p} className="rounded-full border border-white/25 px-3 py-1 text-xs md:text-sm text-slate-200">
                {p}
              </span>
            ))}
          </div>

          <a
            href={campanha.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-8 py-4 text-base md:text-lg font-bold text-slate-950 shadow-lg shadow-orange-900/40 hover:brightness-110 transition"
          >
            {campanha.ctaTexto}
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <p className="mt-6 text-[11px] md:text-xs text-slate-400 max-w-3xl leading-relaxed">{campanha.observacao}</p>
        </div>

        <img
          src={campanha.arte}
          alt={`${campanha.selo} – ${campanha.titulo} ${campanha.subtitulo}`}
          className="w-full max-w-md mx-auto rounded-2xl shadow-2xl shadow-black/50 ring-1 ring-white/10"
          loading="lazy"
        />
      </div>
    </section>
  );
}
