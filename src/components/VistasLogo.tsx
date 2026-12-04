export default function VistasLogo({ className = "h-16 md:h-24 w-auto", variant = "light" }: { className?: string; variant?: "light" | "dark" }) {
  return (
    <img
      src="/logos/vistas.webp"
      alt="Vistas Joanópolis – estilo de morar biosphere by C. Reymond"
      className={`object-contain ${variant === "dark" ? "brightness-0" : ""} ${className}`}
    />
  );
}
