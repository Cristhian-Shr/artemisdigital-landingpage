const servicos = [
  {
    nome: "Tráfego pago",
    resumo:
      "Campanhas no Instagram e no Facebook que levam o cliente direto para o seu WhatsApp, com anúncios que já afastam quem não é público.",
    itens: [
      "Criativos e textos feitos para cada campanha",
      "Otimização para cliente qualificado, não só para mensagem",
      "Relatório com quanto custou cada cliente",
    ],
  },
  {
    nome: "Sites e sistemas",
    resumo:
      "Landing pages rápidas, pensadas para o celular e para uma única ação, e sistemas sob medida para a rotina do seu negócio.",
    itens: [
      "Página focada em levar o visitante ao contato",
      "Integração com WhatsApp e formulários",
      "Sistemas internos e painéis",
    ],
  },
  {
    nome: "Agentes de IA",
    resumo:
      "Uma assistente no WhatsApp que responde em segundos, faz as perguntas certas, marca horário e passa para você só quem está pronto.",
    itens: [
      "Atendimento a qualquer hora, inclusive à noite",
      "Perguntas de qualificação no tom da sua marca",
      "Resumo de cada contato para sua equipe",
    ],
  },
];

export default function Services() {
  return (
    <section id="servicos" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="mx-auto max-w-2xl text-center font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem] md:mx-0 md:text-left">
          Três frentes trabalhando juntas.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-white/70 md:mx-0 md:text-left">
          O anúncio atrai, a página convence e a IA atende. Quando as três
          conversam, cada real investido vira mais cliente e menos curioso.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {servicos.map((s, i) => {
            const destaque = i === servicos.length - 1; // Agentes de IA em destaque
            return (
              <article
                key={s.nome}
                className={`cartao relative overflow-hidden rounded-[1.4rem] border p-8 ${
                  destaque
                    ? "border-violeta-escuro bg-[radial-gradient(circle_at_100%_0%,rgba(47,140,255,0.25),transparent_55%),linear-gradient(160deg,#2a0f6b,#170b3d)] shadow-[0_30px_80px_-40px_rgba(139,44,245,0.8)]"
                    : "border-marinho-claro bg-[#140a35]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute right-5 top-1 font-display text-8xl font-extrabold leading-none ${
                    destaque ? "text-white/[0.08]" : "text-lilas/[0.06]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative font-display text-2xl font-bold">{s.nome}</h3>
                <p className={`relative mt-3 leading-relaxed ${destaque ? "text-white/85" : "text-white/65"}`}>
                  {s.resumo}
                </p>
                <ul
                  className={`relative mt-6 space-y-2.5 border-t pt-5 text-[0.95rem] ${
                    destaque ? "border-lilas/25 text-white" : "border-marinho-claro text-white/85"
                  }`}
                >
                  {s.itens.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-ciano">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
