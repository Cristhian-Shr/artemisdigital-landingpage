import ChatDemo from "./ChatDemo";
import { whatsappLink } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grade-fundo relative overflow-hidden pb-20 pt-32 text-white sm:pt-36 lg:pb-28"
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <h1
            className="subir font-display text-[2.3rem] font-extrabold leading-[1.06] tracking-[-0.025em] sm:text-6xl lg:text-[3.6rem]"
          >
            Transformamos{" "}
            <span className="bg-gradient-to-r from-[#a660ff] via-azul to-ciano bg-clip-text text-transparent">
              cliques
            </span>{" "}
            em{" "}
            <span className="bg-gradient-to-r from-[#a660ff] via-azul to-ciano bg-clip-text text-transparent">
              clientes
            </span>
            .
          </h1>

          <p
            className="subir mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/70 lg:mx-0"
            style={{ animationDelay: "0.15s" }}
          >
            Tráfego pago que leva gente certa para o seu WhatsApp, site que
            converte e uma IA que responde em segundos, qualifica cada contato e
            marca o horário. Tudo conectado, com relatórios enviados para você
            acompanhar os resultados.
          </p>

          <div
            className="subir mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="botao-luz inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violeta to-azul px-7 py-4 text-base font-semibold text-white"
            >
              <WhatsIcon />
              Conversar no WhatsApp
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-4 text-base font-medium text-white transition-colors hover:border-violeta hover:bg-violeta/10"
            >
              Ver como funciona
            </a>
          </div>

          <p
            className="subir vidro mt-9 inline-flex items-center gap-2.5 rounded-full border border-lilas/20 py-2 pl-3 pr-4 text-sm text-lilas"
            style={{ animationDelay: "0.45s" }}
          >
            <span aria-hidden="true" className="pulsar h-2 w-2 rounded-full bg-ciano" />
            Tráfego pago, sites e sistemas, agentes de IA.
          </p>
        </div>

        <ChatDemo />
      </div>
    </section>
  );
}

export function WhatsIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}
