const sinais = [
  {
    titulo: "Some depois de saber o preço",
    texto: "A conversa começa animada e morre na terceira mensagem.",
    icone: (
      <>
        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-5A8 8 0 1 1 21 12z" />
        <path d="M9 12h6" />
      </>
    ),
  },
  {
    titulo: "Ninguém responde à noite",
    texto: "O lead chama às 22h e, de manhã, já falou com o concorrente.",
    icone: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
  },
  {
    titulo: "Não dá pra saber o que vende",
    texto: "Tem relatório de cliques, mas nenhum diz qual anúncio trouxe cliente.",
    icone: <path d="M4 20V10M10 20V4M16 20v-6M22 20H2" />,
  },
];

export default function Problem() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-6 text-center md:grid-cols-2 md:gap-12 md:text-left">
          <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">
            Conversa barata não paga as contas.
          </h2>
          <p className="text-lg leading-relaxed text-white/70">
            Muita campanha comemora o custo por mensagem baixo. Só que boa parte
            dessas conversas é curiosidade: gente de outra cidade, sem prazo,
            que só queria saber o valor. Quem paga é a sua equipe, respondendo
            um por um.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {sinais.map((s) => (
            <li
              key={s.titulo}
              className="cartao rounded-[1.25rem] border border-marinho-claro bg-[#140a35] p-7"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-violeta/20">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                  className="h-5 w-5 text-lilas"
                >
                  {s.icone}
                </svg>
              </span>
              <h3 className="mt-5 font-display text-lg font-bold">{s.titulo}</h3>
              <p className="mt-1.5 leading-relaxed text-white/65">{s.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
