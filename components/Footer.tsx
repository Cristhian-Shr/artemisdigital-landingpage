import Logo from "./Logo";
import { site, whatsappLink } from "@/lib/site";

export default function Footer() {
  const ano = new Date().getFullYear();
  return (
    <footer className="bg-noite pb-28 pt-12 text-white/60 sm:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 border-t border-white/10 px-5 pt-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm">{site.slogan}</p>
        </div>
        <ul className="flex flex-wrap gap-6 text-sm">
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
          </li>
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              WhatsApp {site.whatsappDisplay}
            </a>
          </li>
        </ul>
        <p className="text-sm">
          © {ano} {site.name}
        </p>
      </div>
    </footer>
  );
}
