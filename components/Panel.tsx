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

const numeros = [
  { rotulo: "Conversas", valor: "142", cor: "text-white" },
  { rotulo: "Qualificados", valor: "33", cor: "text-lilas" },
  { rotulo: "Agendados", valor: "19", cor: "text-ciano" },
];

export default function Panel() {
  return (
    <section id="painel" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="vidro grid items-center gap-12 rounded-[1.75rem] border border-lilas/15 bg-[radial-gradient(ellipse_50%_60%_at_100%_100%,rgba(47,140,255,0.16),transparent_70%)] px-5 py-8 sm:p-12 lg:grid-cols-2">
          <div>
            <h2 className="text-center font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.4rem] lg:text-left">
              Você acompanha tudo, sem pedir relatório.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-white/70 lg:mx-0 lg:text-left">
              Cada cliente da Artemis tem um painel próprio, com as campanhas e as
              conversas do WhatsApp lado a lado.
            </p>
            <dl className="mt-8 space-y-5">
              {recursos.map((r) => (
                <div key={r.titulo} className="flex gap-3.5">
                  <span
                    aria-hidden="true"
                    className="w-1 shrink-0 rounded-full bg-gradient-to-b from-violeta to-azul"
                  />
                  <div>
                    <dt className="font-semibold">{r.titulo}</dt>
                    <dd className="mt-0.5 leading-relaxed text-white/65">{r.texto}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <figure
            aria-label="Ilustração do painel do cliente"
            className="rounded-[1.25rem] border border-marinho-claro bg-[#110830] p-4 text-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)] sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-display font-bold">Painel do cliente</p>
              <p className="rounded-full border border-marinho-claro px-2.5 py-1 text-xs text-white/60">
                Últimos 7 dias
              </p>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {numeros.map((k) => (
                <div key={k.rotulo} className="rounded-2xl bg-marinho p-3.5">
                  <p className="text-xs text-white/60">{k.rotulo}</p>
                  <p className={`mt-1 font-display text-2xl font-extrabold ${k.cor}`}>{k.valor}</p>
                </div>
              ))}
            </div>
            <table className="mt-5 w-full text-left text-sm">
              <caption className="sr-only">Campanhas de exemplo</caption>
              <thead className="text-white/55">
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
                            ? "bg-ciano/15 text-[#8fdbff]"
                            : "bg-white/10 text-white/60"
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-display font-semibold tabular-nums">
                      {c.qualificados}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption className="mt-3 text-xs text-white/45">Números ilustrativos.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
