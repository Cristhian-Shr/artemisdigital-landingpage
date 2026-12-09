import { LogoMark } from "./Logo";

type Mensagem = { de: "lead" | "ia"; texto: string };

// Conversa ilustrativa: a IA atendendo um lead vindo de anúncio.
const conversa: Mensagem[] = [
  { de: "lead", texto: "Oi! Vi o anúncio. Quanto custa a criolipólise?" },
  {
    de: "ia",
    texto:
      "Oi! O valor depende da área e do plano montado na avaliação. Qual região você quer tratar?",
  },
  { de: "lead", texto: "Abdômen. Sou de Novo Hamburgo." },
  { de: "ia", texto: "Fica pertinho! Você pensa em começar agora ou está pesquisando?" },
  { de: "lead", texto: "Quero começar ainda este mês." },
];

const NOTA = 86;

export default function ChatDemo() {
  const inicio = 0.6; // segundos até a primeira mensagem
  const passo = 0.5; // segundos entre mensagens
  const atrasoCartao = inicio + conversa.length * passo + 0.1;

  return (
    <figure
      className="subir relative mx-auto w-full max-w-md"
      style={{ animationDelay: "0.3s" }}
      aria-label="Exemplo de atendimento feito por um agente de IA no WhatsApp"
    >
      {/* Símbolo da Artemis girando bem apagado ao fundo */}
      <LogoMark className="girar pointer-events-none absolute -right-14 -top-16 h-auto w-44 opacity-[0.12] sm:w-60" />

      <div className="vidro relative rounded-[1.6rem] border border-lilas/15 p-5 shadow-[0_40px_100px_-40px_rgba(139,44,245,0.6)]">
        {/* Topo estilo WhatsApp */}
        <div className="flex items-center gap-3 border-b border-lilas/10 pb-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violeta to-azul font-display text-sm font-bold">
            IA
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Clínica do cliente</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-whats">
              <span aria-hidden="true" className="pulsar h-1.5 w-1.5 rounded-full bg-ciano" />
              online agora
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 py-5">
          {conversa.map((m, i) => (
            <p
              key={i}
              className={`surgir max-w-[82%] px-3.5 py-2.5 text-[0.9rem] leading-snug ${
                m.de === "lead"
                  ? "self-end rounded-2xl rounded-br-md bg-[#1f6f56] text-white"
                  : "self-start rounded-2xl rounded-bl-md border border-lilas/15 bg-marinho-claro text-white/90"
              }`}
              style={{ animationDelay: `${inicio + i * passo}s` }}
            >
              {m.texto}
            </p>
          ))}
        </div>

        {/* O resultado que importa: o lead já classificado */}
        <figcaption
          className="surgir flex items-center justify-between gap-4 rounded-2xl border border-violeta/50 bg-gradient-to-r from-violeta/20 to-azul/20 px-4 py-3.5"
          style={{ animationDelay: `${atrasoCartao}s` }}
        >
          <div>
            <p className="text-sm font-semibold">Lead qualificado</p>
            <p className="mt-0.5 text-xs text-lilas">Avaliação marcada para quinta, 14h</p>
          </div>
          <div
            className="grid h-13 w-13 shrink-0 place-items-center rounded-full"
            style={{
              background: `conic-gradient(var(--color-ciano) 0 ${NOTA}%, rgb(255 255 255 / 0.1) ${NOTA}% 100%)`,
            }}
          >
            <span className="grid h-10.5 w-10.5 place-items-center rounded-full bg-marinho font-display text-base font-extrabold">
              {NOTA}
            </span>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}
