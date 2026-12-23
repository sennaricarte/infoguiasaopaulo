/**
 * Medição (GTM) inativa por padrão — PR2.
 *
 * Só é considerada ativa quando PUBLIC_GTM_ID contém um ID válido de
 * container do Google Tag Manager. Sem ID válido — variável ausente,
 * vazia ou placeholder — nenhum banner é exibido, nenhum script do GTM
 * é carregado e nenhum cookie de medição é criado. É o estado atual de
 * produção: código no repo, sem container/variável definidos.
 *
 * Ativação (três camadas, todas necessárias):
 * 1. este código no repo (PR2);
 * 2. container GTM criado e publicado, com a tag do GA4 e acionadores
 *    para os eventos dataLayer (whatsapp_click, phone_click,
 *    outbound_click, cadastro_click);
 * 3. PUBLIC_GTM_ID definido como variável de build no Cloudflare
 *    Workers (Settings > Build > Variables), seguido de novo deploy.
 *
 * Sem a camada 3, a medição fica inativa — não quebrada.
 */
function validGtmId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const id = raw.trim().toUpperCase();
  if (!/^GTM-[A-Z0-9]{4,10}$/.test(id)) return null;
  const suffix = id.slice(4);
  // Rejeita placeholders óbvios (GTM-XXXXXXX, GTM-0000000, GTM-AAAAAAA...).
  if (/X{3,}/.test(suffix)) return null;
  if (/^(.)\1+$/.test(suffix)) return null;
  return id;
}

export const GTM_ID: string | null = validGtmId(import.meta.env.PUBLIC_GTM_ID);

export const measurementEnabled: boolean = GTM_ID !== null;
