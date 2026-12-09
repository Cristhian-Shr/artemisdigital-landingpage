import { WhatsIcon } from "./Hero";
import { LogoMark } from "./Logo";
import { whatsappLink } from "@/lib/site";

export default function FinalCta() {
  return (
    <section className="px-5 pb-20 pt-4 text-white sm:px-8 sm:pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-violeta/45 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(139,44,245,0.45),transparent_70%),linear-gradient(160deg,#1e0b55,#110830)] px-5 py-14 text-center sm:px-10 sm:py-16">
        <LogoMark className="girar pointer-events-none absolute -bottom-20 -left-16 h-auto w-52 opacity-10 sm:w-72" />
        <h2 className="relative font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">
          Vamos olhar suas campanhas juntos?
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
          Me chama no WhatsApp e conta como está hoje. A primeira conversa é
          para entender o seu negócio, sem compromisso.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="botao-luz relative mt-9 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violeta to-azul px-8 py-4 text-base font-semibold text-white sm:inline-flex sm:w-auto"
        >
          <WhatsIcon />
          Conversar no WhatsApp
        </a>
      </div>
    </section>
  );
}
