type LogoProps = { className?: string };

// Marca simples: o arco de Ártemis com a flecha apontando para cima.
export default function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="arco" x1="4" y1="28" x2="28" y2="4">
            <stop offset="0" stopColor="#7C5CFF" />
            <stop offset="1" stopColor="#CDBFFF" />
          </linearGradient>
        </defs>
        <path
          d="M5 27C5 15 13 6 27 5"
          stroke="url(#arco)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M9 23L25 7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <path d="M19 7H25V13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight text-white">
        Artemis <span className="font-normal text-lilas">Digital</span>
      </span>
    </span>
  );
}
