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
    <section id="servicos" className="scroll-mt-10 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="mx-auto max-w-2xl text-center md:mx-0 md:text-left font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-noite sm:text-5xl">
          Três frentes trabalhando juntas.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-tinta/70 md:mx-0 md:text-left">
          O anúncio atrai, a página convence e a IA atende. Quando as três
          conversam, cada real investido vira mais cliente e menos curioso.
        </p>

        <div className="mt-14 divide-y divide-noite/10 border-y border-noite/10">
          {servicos.map((s) => (
            <article
              key={s.nome}
              className="grid gap-6 py-10 text-center md:grid-cols-[0.9fr_1.1fr_1fr] md:gap-10 md:text-left"
            >
              <h3 className="font-display text-3xl font-semibold tracking-[-0.02em] text-noite">
                {s.nome}
              </h3>
              <p className="leading-relaxed text-tinta/75">{s.resumo}</p>
              <ul className="space-y-2.5">
                {s.itens.map((item) => (
                  <li key={item} className="flex justify-center gap-3 text-tinta/85 md:justify-start">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violeta to-azul"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
