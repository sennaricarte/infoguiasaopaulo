# Info Guia São Paulo

Guia local da cidade de São Paulo — empresas e profissionais por categoria e
bairro, guias editoriais e dados vivos (agenda, feiras livres, feriados e
serviços). Domínio: https://infoguiasaopaulo.com.br

Posicionamento: diretório local de SP. Não é guia de preços nacional
(Profissionais.app.br) nem portal de notícias (365 Notícias). Identidade
visual própria.

## Stack

- Astro 5 (site estático, `trailingSlash: 'always'`, sitemap)
- Cloudflare Workers (static assets, `wrangler.jsonc`)
- Collections Astro com schema validado: `empresas`, `categorias`,
  `bairros`, `guias`, `eventos`

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção (dist/)
npm run preview  # prévia local do build
npm run deploy   # build + wrangler deploy
```

## Deploy (Cloudflare)

Conectar o repositório em Workers & Pages > Create > Import a repository:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Worker: `infoguiasaopaulo`, assets em `./dist`, 404 própria
(`not_found_handling: 404-page`) e `auto-trailing-slash`.

## Regras do diretório (anti-página-fina)

- Empresa só ganha página indexável com cadastro completo (nome, categoria,
  bairro, endereço ou área de atendimento, telefone/WhatsApp, horário e
  descrição própria de 300+ caracteres). O schema da collection `empresas`
  impõe o mínimo no build.
- Categoria × bairro só existe com 5+ empresas reais completas na combinação.
- Sem avaliação inventada e sem `aggregateRating` de enfeite.
- Sitemap só com páginas indexáveis completas.

## Medição e consentimento (PR2)

Código de medição no repo, **inativo em produção**: sem `PUBLIC_GTM_ID`
válido, nenhum banner aparece, nenhum script do GTM é carregado e nenhum
cookie de medição é criado (`src/lib/measurement.ts`,
`src/components/Consent.astro`).

Com a variável definida, o comportamento é: banner LGPD com
aceitar/recusar de peso equivalente, Consent Mode v2 com defaults negados
antes de qualquer tag, GTM carregado somente após o aceite, eventos
dataLayer de clique só com consentimento (`whatsapp_click`,
`phone_click`, `outbound_click`, `cadastro_click`, sem dado pessoal) e
botão “Privacidade e cookies” no rodapé para rever/revogar a escolha
(persistida em `localStorage`, chave `infoguia-consent-v1`).

Ativação — três camadas, todas necessárias:

1. **Código** no repo (este PR2);
2. **Container GTM** criado e publicado, com a tag do GA4 e acionadores
   para os quatro eventos acima;
3. **`PUBLIC_GTM_ID`** definido como variável de build no Cloudflare
   Workers (Settings > Build > Variables), seguido de novo deploy
   (ver `.env.example`).

Sem a camada 3, a medição fica inativa — não quebrada. Conta/container
GTM e GA4 ainda a definir.

## Estado do MVP e pendências

PR1 (este scaffold): layout, rotas, collections, 10 categorias, 10 bairros,
páginas-estrutura de guias/agenda/feiras/feriados, institucionais em
rascunho honesto (sem contato nem dado inventado) e 404.

Pendências conhecidas:

- Cadastros-semente reais de empresas (mín. 50, sendo 10 completos) — PR4
- Dados institucionais finais (responsável, e-mail/WhatsApp oficiais,
  editor) — PR3
- GTM/GA4 e conta do Google Search Console — PR2/lançamento
- DNS: domínio registrado no Registro.br; delegação para a Cloudflare é
  etapa posterior ao scaffold
- Auditoria dos backlinks antigos antes de recriar/redirecionar qualquer
  URL histórica
