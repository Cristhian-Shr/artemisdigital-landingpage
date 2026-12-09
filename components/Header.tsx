import Logo from "./Logo";
import { whatsappLink } from "@/lib/site";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#painel", label: "Painel" },
  { href: "#duvidas", label: "Dúvidas" },
];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#inicio" aria-label="Artemis Digital, início">
          <Logo />
        </a>
        <nav aria-label="Seções" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-white/75">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/60"
        >
          Falar no WhatsApp
        </a>
      </div>
    </header>
  );
}
