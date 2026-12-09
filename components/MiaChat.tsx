"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { site, whatsappLink } from "@/lib/site";

type Msg = { de: "mia" | "voce"; texto: string };

const boasVindas: Msg = {
  de: "mia",
  texto:
    "Oi! Eu sou a MIA, assistente virtual da Artemis Digital. Me conta: qual é o seu negócio?",
};

// Remove a linha interna de resumo que a MIA gera para a equipe.
function limpar(texto: string): string {
  return texto.split("[LEAD ARTEMIS]")[0].trim();
}

function novaSessao(): string {
  try {
    const salva = sessionStorage.getItem("mia-sessao");
    if (salva) return salva;
    const id = crypto.randomUUID();
    sessionStorage.setItem("mia-sessao", id);
    return id;
  } catch {
    return `mia-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

export default function MiaChat() {
  const [aberto, setAberto] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([boasVindas]);
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const sessao = useRef<string>("");
  const fim = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    sessao.current = novaSessao();
  }, []);

  useEffect(() => {
    if (aberto) campo.current?.focus();
  }, [aberto]);

  useEffect(() => {
    fim.current?.scrollIntoView({ block: "end" });
  }, [msgs, enviando]);

  useEffect(() => {
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") setAberto(false);
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, []);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const pergunta = texto.trim();
    if (!pergunta || enviando) return;

    setMsgs((m) => [...m, { de: "voce", texto: pergunta }]);
    setTexto("");
    setEnviando(true);

    try {
      const resp = await fetch(site.miaWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "sendMessage",
          sessionId: sessao.current,
          chatInput: pergunta,
        }),
      });
      if (!resp.ok) throw new Error(String(resp.status));
      const dados: { output?: string } = await resp.json();
      const resposta = limpar(dados.output ?? "");
      setMsgs((m) => [
        ...m,
        { de: "mia", texto: resposta || "Pode me contar um pouco mais?" },
      ]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          de: "mia",
          texto: `Não consegui responder agora. Tente de novo em instantes ou use o botão "Conversar no WhatsApp" da página.`,
        },
      ]);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {aberto && (
        <section
          role="dialog"
          aria-label="Conversa com a MIA, assistente da Artemis Digital"
          className="flex h-[32rem] max-h-[calc(100vh-7rem)] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-white/10 bg-noite text-white shadow-2xl shadow-black/40"
        >
          <header className="flex items-center gap-3 border-b border-white/10 bg-marinho px-5 py-4">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violeta to-azul font-display text-sm font-semibold text-white">
              MIA
            </span>
            <div className="flex-1 leading-tight">
              <p className="font-display font-semibold">MIA</p>
              <p className="text-xs text-white/55">Assistente virtual da Artemis</p>
            </div>
            <button
              type="button"
              onClick={() => setAberto(false)}
              aria-label="Fechar conversa"
              className="grid h-9 w-9 place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </header>

          <div className="flex-1 space-y-2.5 overflow-y-auto px-4 py-5" aria-live="polite">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[0.92rem] leading-snug ${
                  m.de === "voce"
                    ? "ml-auto rounded-br-md bg-gradient-to-r from-violeta to-azul text-white"
                    : "rounded-bl-md bg-white/10 text-white/90"
                }`}
              >
                {m.texto}
              </p>
            ))}
            {enviando && (
              <p className="w-fit rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2.5 text-sm text-white/60">
                MIA está digitando…
              </p>
            )}
            <div ref={fim} />
          </div>

          <form onSubmit={enviar} className="flex items-center gap-2 border-t border-white/10 p-3">
            <label htmlFor="mia-campo" className="sr-only">
              Sua mensagem
            </label>
            <input
              id="mia-campo"
              ref={campo}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Escreva sua mensagem"
              autoComplete="off"
              className="flex-1 rounded-full bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-lilas"
            />
            <button
              type="submit"
              disabled={enviando || !texto.trim()}
              className="rounded-full bg-violeta px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-violeta-escuro disabled:opacity-40"
            >
              Enviar
            </button>
          </form>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="border-t border-white/10 py-2.5 text-center text-xs text-white/55 hover:text-white"
          >
            Prefere falar com uma pessoa? Chame no WhatsApp
          </a>
        </section>
      )}

      <button
        type="button"
        onClick={() => setAberto((a) => !a)}
        aria-expanded={aberto}
        aria-label={aberto ? "Fechar conversa" : "Converse aqui com a MIA"}
        className="botao-luz flex items-center gap-3 rounded-full bg-gradient-to-r from-violeta to-azul p-2 text-white shadow-[0_16px_40px_-10px_rgba(110,60,255,0.7)] sm:pr-5"
      >
        <span className="pulsar grid h-10 w-10 place-items-center rounded-full bg-noite font-display text-xs font-extrabold text-white">
          MIA
        </span>
        <span className="hidden text-sm font-semibold sm:inline">
          {aberto ? "Fechar conversa" : "Converse aqui"}
        </span>
      </button>
    </div>
  );
}
