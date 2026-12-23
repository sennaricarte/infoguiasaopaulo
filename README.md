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

## Medição (PR2)

Medição ainda **não ativada**. O ponto de extensão é a variável
`PUBLIC_GTM_ID` (ver `.env.example`): no PR2 entram banner de consentimento
LGPD e carregamento do GTM somente após o consentimento, com eventos de
clique (WhatsApp/telefone/site/cadastro). Sem a variável, nenhum script de
medição é carregado.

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
