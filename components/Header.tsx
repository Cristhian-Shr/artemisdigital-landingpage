import Logo from "./Logo";
import { whatsappLink } from "@/lib/site";
import { WhatsIcon } from "./Hero";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#relatorios", label: "Relatórios" },
  { href: "#duvidas", label: "Dúvidas" },
];

// Menu em "pílula" de vidro, fixo no topo enquanto a página rola.
export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4 sm:px-6">
      <div className="vidro mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-lilas/15 py-2 pl-4 pr-2 sm:pl-5">
        <a href="#inicio" aria-label="Artemis Digital, início">
          <Logo />
        </a>
        <nav aria-label="Seções" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-white/70">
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
          className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-violeta hover:bg-violeta/10 md:flex md:h-auto md:w-auto md:px-5 md:py-2.5"
        >
          <WhatsIcon className="h-5 w-5 md:hidden" />
          <span className="hidden text-sm font-medium md:inline">Falar no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
