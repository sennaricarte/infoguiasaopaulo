import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Regras anti-página-fina (PLANO-MVP.md, seção 2):
// empresa só vira página indexável com cadastro completo; os campos
// obrigatórios abaixo são o mínimo da regra 1. Cadastro incompleto
// não entra nesta collection como publicado (status != 'publicada').
const empresas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/empresas' }),
  schema: z.object({
    nome: z.string(),
    categoria: z.string(),
    // Categorias secundárias: a empresa tem uma página só (categoria
    // principal), mas pode aparecer como card nas secundárias.
    categoriasSecundarias: z.array(z.string()).default([]),
    bairro: z.string(),
    endereco: z.string().optional(),
    areaAtendimento: z.string().optional(),
    // Ressalva honesta de localização (sede vs área, enquadramento de bairro).
    notaLocalizacao: z.string().optional(),
    telefone: z.string(),
    whatsapp: z.string().optional(),
    site: z.string().url().optional(),
    instagram: z.string().url().optional(),
    // Fonte pública oficial de onde os dados foram conferidos.
    fonteUrl: z.string().url().optional(),
    horario: z.string(),
    descricao: z.string().min(300),
    destaque: z.boolean().default(false),
    status: z.enum(['rascunho', 'publicada']).default('rascunho'),
    atualizadoEm: z.coerce.date().optional(),
  }).refine((e) => Boolean(e.endereco || e.areaAtendimento), {
    message: 'Empresa precisa de endereço ou área de atendimento.',
  }),
});

const categorias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/categorias' }),
  schema: z.object({
    nome: z.string(),
    descricao: z.string(),
    ordem: z.number(),
  }),
});

const bairros = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bairros' }),
  schema: z.object({
    nome: z.string(),
    zona: z.string(),
    descricao: z.string(),
    ordem: z.number(),
  }),
});

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    autor: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCredit: z.string().optional(),
    imagePosition: z.enum(['top', 'center', 'bottom']).optional(),
    categorias: z.array(z.string()).default([]),
    bairros: z.array(z.string()).default([]),
    sponsored: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const eventos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/eventos' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    inicio: z.coerce.date(),
    fim: z.coerce.date().optional(),
    local: z.string(),
    bairro: z.string().optional(),
    fonteNome: z.string(),
    fonteUrl: z.string().url(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { empresas, categorias, bairros, guias, eventos };
