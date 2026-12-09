import { WhatsIcon } from "./Hero";
import { site, whatsappLink } from "@/lib/site";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-noite py-24 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[28rem] w-[50rem] -translate-x-1/2 rounded-full bg-violeta/25 blur-[120px]"
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          Vamos olhar suas campanhas juntos?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
          Me chama no WhatsApp e conta como está hoje. A primeira conversa é
          para entender o seu negócio, sem compromisso.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-violeta px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-violeta-escuro"
        >
          <WhatsIcon />
          Conversar no WhatsApp
        </a>
        <p className="mt-4 text-sm text-white/50">{site.whatsappDisplay}</p>
      </div>
    </section>
  );
}
