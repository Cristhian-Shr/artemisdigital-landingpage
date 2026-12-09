import Logo from "./Logo";
import { whatsappLink } from "@/lib/site";
import { WhatsIcon } from "./Hero";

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
          aria-label="Falar no WhatsApp"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 md:flex md:h-auto md:w-auto md:px-4 md:py-2"
        >
          <WhatsIcon className="h-5 w-5 md:hidden" />
          <span className="hidden text-sm font-medium md:inline">Falar no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
