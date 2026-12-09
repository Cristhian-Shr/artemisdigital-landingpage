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

export default function ChatDemo() {
  const passo = 0.7; // segundos entre mensagens
  const atrasoCartao = conversa.length * passo + 0.3;

  return (
    <figure
      className="relative mx-auto w-full max-w-sm"
      aria-label="Exemplo de atendimento feito por um agente de IA no WhatsApp"
    >
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-marinho shadow-2xl shadow-black/40">
        {/* Topo estilo WhatsApp */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-marinho-claro px-5 py-4">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violeta to-azul font-display text-sm font-semibold">
            IA
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Clínica do cliente</p>
            <p className="text-xs text-whats">online agora</p>
          </div>
        </div>

        <div className="flex min-h-[22rem] flex-col gap-2.5 px-4 py-5">
          {conversa.map((m, i) => (
            <p
              key={i}
              className={`surgir max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.9rem] leading-snug ${
                m.de === "lead"
                  ? "self-end rounded-br-md bg-[#1f6f56] text-white"
                  : "self-start rounded-bl-md bg-white/10 text-white/90"
              }`}
              style={{ animationDelay: `${i * passo}s` }}
            >
              {m.texto}
            </p>
          ))}
        </div>
      </div>

      {/* O resultado que importa: o lead já classificado */}
      <figcaption
        className="surgir absolute -bottom-8 -left-4 w-64 rounded-2xl bg-white p-4 text-tinta shadow-xl sm:-left-10"
        style={{ animationDelay: `${atrasoCartao}s` }}
      >
        <p className="text-sm font-semibold">Lead qualificado</p>
        <p className="mt-0.5 text-xs text-tinta/60">Avaliação marcada para quinta, 14h</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-nevoa">
            <div
              className="preencher h-full rounded-full bg-gradient-to-r from-violeta to-azul"
              style={
                {
                  "--nota": "86%",
                  animationDelay: `${atrasoCartao + 0.2}s`,
                } as React.CSSProperties
              }
            />
          </div>
          <span className="font-display text-sm font-semibold">86</span>
        </div>
      </figcaption>
    </figure>
  );
}
