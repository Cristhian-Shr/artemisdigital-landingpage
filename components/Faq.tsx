const perguntas = [
  {
    p: "Preciso ter um site para começar?",
    r: "Não. As campanhas podem levar direto para o WhatsApp. Se um site ou landing page fizer diferença para o seu caso, isso aparece no diagnóstico.",
  },
  {
    p: "Quanto preciso investir em anúncios?",
    r: "Depende da sua região, do serviço e da meta de clientes. O valor é definido junto com você no diagnóstico, antes de qualquer campanha ir ao ar.",
  },
  {
    p: "A IA substitui a minha equipe?",
    r: "Não. Ela responde na hora, tira as primeiras dúvidas e organiza os contatos. Sua equipe recebe quem já está pronto, com um resumo da conversa.",
  },
  {
    p: "Em quanto tempo vejo resultado?",
    r: "As primeiras semanas servem para testar públicos e criativos. Os ajustes são semanais e você acompanha tudo pelos relatórios que enviamos. Não prometemos números antes de conhecer o seu negócio.",
  },
];

export default function Faq() {
  return (
    <section id="duvidas" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2 className="text-center font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">
          Dúvidas comuns
        </h2>
        <div className="mt-10 space-y-3">
          {perguntas.map((q) => (
            <details key={q.p} className="cartao group rounded-2xl border border-marinho-claro bg-[#140a35] px-5 py-5 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-[1.05rem] font-semibold text-white">
                {q.p}
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-lilas/20 text-lilas transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-white/65">{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
