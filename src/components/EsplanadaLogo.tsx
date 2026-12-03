interface EsplanadaLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export default function EsplanadaLogo({ className = '', variant = 'light' }: EsplanadaLogoProps) {
  return (
    <img
      src="/logos/esplanada.webp"
      alt="Esplanada Jaú"
      className={className}
    />
  );
}
