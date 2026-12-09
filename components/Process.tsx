const etapas = [
  {
    nome: "Diagnóstico",
    texto:
      "Analisamos o cenário atual da sua empresa para entender as dificuldades e onde o cliente está se perdendo.",
  },
  {
    nome: "Plano",
    texto:
      "Definimos juntos o que é um cliente bom para o seu negócio: região, momento e perfil.",
  },
  {
    nome: "Implementação",
    texto:
      "Campanhas, página e assistente de IA no ar, conectados entre si e ao seu WhatsApp.",
  },
  {
    nome: "Ajuste semanal",
    texto:
      "Toda semana os números são revisados e o que não traz cliente é trocado.",
  },
];

// Cor de cada número, do violeta ao ciano, acompanhando a linha do tempo.
const cores = [
  "from-violeta to-violeta-escuro text-white",
  "from-[#7a2cf5] to-[#4a6bff] text-white",
  "from-[#4a6bff] to-azul text-white",
  "from-azul to-ciano text-noite",
];

export default function Process() {
  return (
    <section id="como-funciona" className="scroll-mt-24 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-center font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-left sm:text-[2.6rem]">
          Como funciona
        </h2>

        <div className="relative mt-12">
          {/* Linha do tempo com um ponto de luz correndo (só em telas largas) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[22px] top-[21px] hidden h-0.5 bg-gradient-to-r from-violeta via-azul to-ciano lg:block"
          >
            <span className="fluir absolute -top-1 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_14px_var(--color-ciano)]" />
          </div>

          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {etapas.map((e, i) => (
              <li key={e.nome} className="text-center sm:text-left">
                <span
                  className={`mx-auto grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br font-display font-extrabold shadow-[0_0_0_6px_var(--color-noite)] sm:mx-0 ${cores[i]}`}
                >
                  {i + 1}
                </span>
                <div className="cartao mt-5 rounded-[1.1rem] border border-marinho-claro bg-[#140a35] p-6 text-left">
                  <h3 className="font-display text-lg font-bold">{e.nome}</h3>
                  <p className="mt-1.5 leading-relaxed text-white/65">{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
