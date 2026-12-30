// Helpers do diretório de empresas (lote 1 de semeadura, 23/12/2026).
// Política aprovada pelo Senna: cadastro pode ser incluído a partir de
// dados públicos oficiais da empresa, sempre com canal visível de
// correção/complementação/remoção pelo WhatsApp oficial do guia.

export const WHATSAPP_GUIA = '5511961485763';
export const WHATSAPP_GUIA_EXIBICAO = '(11) 96148-5763';

/** Link de correção pré-preenchido identificando a empresa. */
export function linkCorrecao(nomeEmpresa: string): string {
  const texto =
    `Olá! Falo do cadastro "${nomeEmpresa}" no Info Guia São Paulo. ` +
    'Quero corrigir, completar ou remover os dados publicados.';
  return `https://wa.me/${WHATSAPP_GUIA}?text=${encodeURIComponent(texto)}`;
}

/** Link de destaque (CTA sem preço) identificando a empresa. */
export function linkDestaqueEmpresa(nomeEmpresa: string): string {
  const texto =
    `Olá! Sou da ${nomeEmpresa} e quero saber como dar mais destaque ` +
    'ao nosso anúncio no Info Guia São Paulo.';
  return `https://wa.me/${WHATSAPP_GUIA}?text=${encodeURIComponent(texto)}`;
}

/** Link de destaque identificando a categoria e, quando houver, o bairro. */
export function linkDestaqueCategoria(categoria: string, bairro?: string): string {
  const onde = bairro ? `${categoria} em ${bairro}` : categoria;
  const texto =
    `Olá! Quero saber como dar destaque à minha empresa em ${onde} ` +
    'no Info Guia São Paulo.';
  return `https://wa.me/${WHATSAPP_GUIA}?text=${encodeURIComponent(texto)}`;
}

/** Link de destaque genérico, para a página /anuncie/. */
export function linkDestaqueGeral(): string {
  const texto = 'Olá! Quero saber como dar destaque à minha empresa no Info Guia São Paulo.';
  return `https://wa.me/${WHATSAPP_GUIA}?text=${encodeURIComponent(texto)}`;
}

function digitos(valor: string): string {
  return valor.replace(/\D/g, '');
}

/** href tel: a partir do telefone de exibição; null se não der para discar com segurança. */
export function telHref(telefone: string): string | null {
  const d = digitos(telefone);
  if (d.startsWith('0800') && d.length >= 10) return `tel:${d}`;
  if (d.length === 10 || d.length === 11) return `tel:+55${d}`;
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) return `tel:+${d}`;
  return null;
}

/** href wa.me a partir do WhatsApp de exibição; null se não for celular com DDD. */
export function waHref(whatsapp: string | undefined | null): string | null {
  if (!whatsapp) return null;
  const d = digitos(whatsapp);
  if (d.length === 10 || d.length === 11) return `https://wa.me/55${d}`;
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) return `https://wa.me/${d}`;
  return null;
}

/** Ordenação das listagens: destaque identificado primeiro, depois alfabética. */
export function ordenarEmpresas<T extends { data: { nome: string; destaque?: boolean } }>(
  empresas: T[],
): T[] {
  return [...empresas].sort((a, b) => {
    const da = a.data.destaque ? 0 : 1;
    const db = b.data.destaque ? 0 : 1;
    if (da !== db) return da - db;
    return a.data.nome.localeCompare(b.data.nome, 'pt-BR');
  });
}

export function ordenarPorNome<T extends { nome: string }>(itens: T[]): T[] {
  return [...itens].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}

/** Tipo schema.org por categoria — só com dados reais, sem avaliação nem geo inventado. */
const TIPO_SCHEMA: Record<string, string> = {
  'desentupidoras-e-encanadores': 'Plumber',
  eletricistas: 'Electrician',
  dedetizadoras: 'ProfessionalService',
  'clinicas-odontologicas': 'Dentist',
  'estetica-e-beleza': 'HealthAndBeautyBusiness',
  academias: 'ExerciseGym',
  restaurantes: 'Restaurant',
  'oficinas-mecanicas': 'AutoRepair',
  'pet-shops-e-veterinarias': 'VeterinaryCare',
  imobiliarias: 'RealEstateAgent',
  'escolas-e-cursos': 'School',
};

export function tipoSchema(categoria: string, slug: string): string {
  if (slug === 'faap' || slug === 'universidade-presbiteriana-mackenzie') {
    return 'CollegeOrUniversity';
  }
  return TIPO_SCHEMA[categoria] ?? 'LocalBusiness';
}

export interface CombinacaoAncora {
  categoria: string;
  bairro: string;
  /** Combinação temporariamente abaixo do mínimo de 5 após remoção de
   * cadastro, aguardando reposição no próximo lote de semeadura. */
  aguardandoReposicao?: boolean;
  /** Texto local próprio da combinação — honesto sobre sede vs área de atendimento. */
  texto: string;
}

// Combinações categoria×bairro do lote 1 (regra anti-página-fina do
// PLANO-MVP.md, seção 2): só as 11 âncoras levantadas, cada uma com pelo
// menos 5 empresas reais listadas (publicadas + em validação), salvo as
// marcadas aguardandoReposicao após remoção de cadastro. Nada de
// multiplicação cartesiana além destas.
export const COMBINACOES_ANCORA: CombinacaoAncora[] = [
  {
    categoria: 'desentupidoras-e-encanadores',
    bairro: 'centro',
    aguardandoReposicao: true,
    texto:
      'No Centro — Sé, República e arredores — desentupidora costuma trabalhar por área de atendimento, não com loja no bairro: prédios antigos, comércios e condomínios chamam pelo telefone ou WhatsApp e a equipe se desloca. As empresas abaixo declaram atendimento à região central nos canais oficiais; quando o endereço publicado é administrativo ou fica em outro bairro, o cadastro deixa isso claro. Confirme disponibilidade, forma de cobrança e garantia antes de autorizar o serviço.',
  },
  {
    categoria: 'eletricistas',
    bairro: 'tatuape',
    texto:
      'O Tatuapé concentra prédios residenciais, comércios e condomínios que demandam eletricista para manutenção, quadros de distribuição, chuveiros e emergências. Parte das empresas abaixo tem base no bairro e parte declara atendimento à região — o cadastro de cada uma indica qual é o caso. Para serviço emergencial, confirme pelo WhatsApp se há plantão e qual é a forma de orçamento antes da visita.',
  },
  {
    categoria: 'dedetizadoras',
    bairro: 'santana',
    aguardandoReposicao: true,
    texto:
      'Em Santana e na Zona Norte, dedetizadora atende por agendamento: a empresa se desloca até residências, comércios e condomínios para controle de baratas, formigas, cupins e roedores. As empresas abaixo declaram atendimento a Santana nos canais oficiais, com bases em outros pontos da Zona Norte ou da capital — nenhum cadastro aqui finge sede no bairro. Pergunte sobre produto usado, preparo do ambiente e garantia do serviço.',
  },
  {
    categoria: 'clinicas-odontologicas',
    bairro: 'moema',
    texto:
      'Moema tem uma das ofertas mais densas de clínicas odontológicas da Zona Sul, muitas em conjuntos comerciais perto das estações Moema e Eucaliptos do metrô. As clínicas abaixo ficam no bairro, com endereço, telefone e horário publicados nos canais oficiais. Tratamentos, convênios e valores mudam por clínica: confirme diretamente antes de agendar a avaliação.',
  },
  {
    categoria: 'estetica-e-beleza',
    bairro: 'pinheiros',
    texto:
      'Pinheiros mistura salões de rua, clínicas de estética e spas em ruas como Mateus Grou, Pais Leme e Oscar Freire, a poucos minutos das estações Fradique Coutinho e Faria Lima. Os estabelecimentos abaixo ficam no bairro e trabalham, em geral, com agendamento prévio. Serviços, profissionais e valores variam: confirme pelo telefone ou WhatsApp antes de ir.',
  },
  {
    categoria: 'academias',
    bairro: 'vila-mariana',
    texto:
      'A Vila Mariana tem academias de bairro, studios e centros de treino espalhados entre a Ana Rosa, a Santa Cruz e as ruas residenciais do entorno. As opções abaixo ficam no bairro, com endereço e canais oficiais de contato. Turmas, horários e planos mudam com frequência — a maioria oferece aula experimental ou visita agendada pelo WhatsApp.',
  },
  {
    categoria: 'restaurantes',
    bairro: 'pinheiros',
    texto:
      'Pinheiros é um dos polos gastronômicos mais fortes de São Paulo, com casas de cozinha baiana, contemporânea, italiana e japonesa a poucas quadras do Largo da Batata e da Praça Benedito Calixto. Os restaurantes abaixo ficam no bairro; cardápio, reserva e horário de funcionamento devem ser confirmados nos canais oficiais, porque mudam em feriados e fins de semana.',
  },
  {
    categoria: 'oficinas-mecanicas',
    bairro: 'lapa',
    texto:
      'A Lapa concentra oficinas mecânicas e auto centers que atendem toda a Zona Oeste, muitos em galpões nas ruas comerciais do bairro e do Alto da Lapa. As oficinas abaixo ficam na região, com endereço e horário publicados. Antes de deixar o carro, peça orçamento por escrito, prazo estimado e garantia das peças e do serviço.',
  },
  {
    categoria: 'pet-shops-e-veterinarias',
    bairro: 'santo-amaro',
    texto:
      'Santo Amaro e o distrito vizinho da Chácara Santo Antônio têm clínicas veterinárias, pet shops e hospitais animais que atendem toda a Zona Sul, alguns com emergência 24 horas. Os cadastros abaixo indicam endereço ou área de atendimento e o horário publicado nos canais oficiais. Em emergência, ligue antes de sair de casa para confirmar plantão e estrutura disponível.',
  },
  {
    categoria: 'imobiliarias',
    bairro: 'moema',
    texto:
      'Moema e o Planalto Paulista concentram imobiliárias voltadas a imóveis residenciais de médio e alto padrão na Zona Sul, perto do Parque Ibirapuera. As imobiliárias abaixo atuam na região, com endereço e canais oficiais de contato. Carteira de imóveis, condições de locação e venda mudam rápido: confirme diretamente com a equipe antes de visitar um imóvel.',
  },
  {
    categoria: 'escolas-e-cursos',
    bairro: 'higienopolis',
    texto:
      'Higienópolis é um dos polos de ensino mais tradicionais de São Paulo: colégios de ensino básico, universidades e instituições culturais dividem as ruas arborizadas entre a Avenida Paulista e o Centro. As instituições abaixo ficam no bairro ou no entorno imediato, com endereço e canais oficiais de atendimento. Processos de matrícula, bolsas e visitas guiadas seguem calendário próprio de cada instituição.',
  },
];

export function combinacaoAncora(categoria: string, bairro: string): CombinacaoAncora | undefined {
  return COMBINACOES_ANCORA.find((c) => c.categoria === categoria && c.bairro === bairro);
}
