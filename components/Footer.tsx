import Logo from "./Logo";
import { site, whatsappLink } from "@/lib/site";

export default function Footer() {
  const ano = new Date().getFullYear();
  return (
    <footer className="bg-noite pb-28 pt-12 text-white/60 sm:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 border-t border-white/10 px-5 pt-10 sm:px-8 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div>
          <Logo size="lg" />
          <p className="mx-auto mt-3 max-w-sm text-sm md:mx-0">{site.slogan}</p>
        </div>
        <ul className="flex flex-wrap justify-center gap-6 text-sm">
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
          </li>
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              WhatsApp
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
