const sinais = [
  {
    titulo: "Some depois de saber o preço",
    texto: "A conversa começa animada e morre na terceira mensagem.",
  },
  {
    titulo: "Ninguém responde à noite",
    texto: "O lead chama às 22h e, de manhã, já falou com o concorrente.",
  },
  {
    titulo: "Não dá pra saber o que vende",
    texto: "Tem relatório de cliques, mas nenhum diz qual anúncio trouxe cliente.",
  },
];

export default function Problem() {
  return (
    <section className="bg-nevoa py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-noite sm:text-5xl">
            Conversa barata não paga as contas.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg md:mx-0 leading-relaxed text-tinta/75">
            Muita campanha comemora o custo por mensagem baixo. Só que boa parte
            dessas conversas é curiosidade: gente de outra cidade, sem prazo,
            que só queria saber o valor. Quem paga é a sua equipe, respondendo
            um por um.
          </p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-noite/10 sm:grid-cols-3">
          {sinais.map((s) => (
            <li key={s.titulo} className="bg-nevoa p-7 text-center sm:bg-white sm:text-left">
              <h3 className="font-display text-xl font-semibold text-noite">{s.titulo}</h3>
              <p className="mt-2 leading-relaxed text-tinta/70">{s.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
