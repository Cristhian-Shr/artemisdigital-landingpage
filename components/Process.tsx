const etapas = [
  {
    nome: "Diagnóstico",
    texto:
      "Olhamos suas campanhas, seu WhatsApp e seu site para entender onde o cliente está se perdendo.",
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

export default function Process() {
  return (
    <section
      id="como-funciona"
      className="scroll-mt-10 bg-noite py-24 text-white sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="mx-auto max-w-2xl text-center sm:mx-0 sm:text-left font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          Como funciona
        </h2>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {etapas.map((e, i) => (
            <li key={e.nome} className="relative border-t border-white/15 pt-6 text-center sm:text-left">
              <span className="font-display text-5xl font-semibold bg-gradient-to-br from-violeta to-azul bg-clip-text text-transparent">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">{e.nome}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
