const recursos = [
  {
    titulo: "Campanhas ativas e pausadas",
    texto: "Veja o que está rodando agora e quanto cada campanha já investiu.",
  },
  {
    titulo: "Panorama de resultados",
    texto: "Conversas, leads qualificados e custo por cliente em uma tela só.",
  },
  {
    titulo: "Conversas do WhatsApp",
    texto: "Acompanhe o que a assistente respondeu e quem está pronto para fechar.",
  },
];

// Painel ilustrativo, sem dados reais de clientes.
const campanhas = [
  { nome: "Avaliação abdômen", status: "Ativa", qualificados: 18 },
  { nome: "Criolipólise verão", status: "Ativa", qualificados: 11 },
  { nome: "Remarketing site", status: "Pausada", qualificados: 4 },
];

export default function Panel() {
  return (
    <section id="painel" className="scroll-mt-10 bg-nevoa py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-noite sm:text-5xl">
            Você acompanha tudo, sem pedir relatório.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg lg:mx-0 leading-relaxed text-tinta/70">
            Cada cliente da Artemis tem um painel próprio, com as campanhas e as
            conversas do WhatsApp lado a lado.
          </p>
          <dl className="mt-10 space-y-6">
            {recursos.map((r) => (
              <div key={r.titulo}>
                <dt className="font-display text-lg font-semibold text-noite">{r.titulo}</dt>
                <dd className="mt-1 leading-relaxed text-tinta/70">{r.texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure
          aria-label="Ilustração do painel do cliente"
          className="rounded-3xl bg-noite p-6 text-white shadow-2xl shadow-noite/30"
        >
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold">Painel do cliente</p>
            <p className="text-xs text-white/50">Últimos 7 dias</p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { rotulo: "Conversas", valor: "142" },
              { rotulo: "Qualificados", valor: "33" },
              { rotulo: "Agendados", valor: "19" },
            ].map((k) => (
              <div key={k.rotulo} className="rounded-2xl bg-marinho p-4">
                <p className="text-xs text-white/55">{k.rotulo}</p>
                <p className="mt-1 font-display text-2xl font-bold">{k.valor}</p>
              </div>
            ))}
          </div>
          <table className="mt-6 w-full text-left text-sm">
            <caption className="sr-only">Campanhas de exemplo</caption>
            <thead className="text-white/50">
              <tr>
                <th className="pb-2 font-normal">Campanha</th>
                <th className="pb-2 font-normal">Status</th>
                <th className="pb-2 text-right font-normal">Qualificados</th>
              </tr>
            </thead>
            <tbody>
              {campanhas.map((c) => (
                <tr key={c.nome} className="border-t border-white/10">
                  <td className="py-3">{c.nome}</td>
                  <td className="py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs ${
                        c.status === "Ativa"
                          ? "bg-whats/15 text-whats"
                          : "bg-white/10 text-white/60"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3 text-right font-display font-semibold">{c.qualificados}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <figcaption className="mt-4 text-xs text-white/40">
            Números ilustrativos.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
