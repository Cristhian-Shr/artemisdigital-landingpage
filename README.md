# Landing page da Artemis Digital

Next.js (App Router) + React + TypeScript + Tailwind CSS v4.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Publicar

- **Vercel (mais simples):** suba a pasta para um repositório no GitHub e importe na Vercel.
- **Hostinger / VPS:** `npm run build` e depois `npm run start` (Node 18.18 ou mais novo).

## O que editar

- `lib/site.ts`: WhatsApp, mensagem pré-preenchida, Instagram e o endereço do chat da MIA.
- `components/`: cada seção da página tem o seu arquivo.
- `app/globals.css`: cores da marca (bloco `@theme`).

## MIA (chat da página)

O botão "Falar com a MIA" conversa com o workflow **MIA - Assistente Artemis Digital** no n8n
(`miaWebhookUrl` em `lib/site.ts`). As conversas ficam na aba Executions desse workflow.
Quando a MIA coleta nome e WhatsApp, ela gera uma linha `[LEAD ARTEMIS]` com o resumo
(o visitante não vê essa linha).

Se o domínio final do site for, por exemplo, `artemisdigital.com.br`, troque
"Allowed Origins" no nó "Chat da MIA" de `*` para esse domínio.
