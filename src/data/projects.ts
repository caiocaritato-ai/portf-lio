import { asset } from '../lib/asset'
/**
 * BIBLIOTECA DE PROJETOS
 * ------------------------------------------------------------------
 * Para adicionar um projeto novo:
 *   1. Crie uma pasta em /public/images/projects/<slug>/ com as imagens.
 *   2. Copie um dos objetos abaixo, troque o `slug` e preencha os campos.
 *   3. A ordem deste array é a ordem da biblioteca e do carrossel da home.
 *
 * Campos com `null` aparecem como "A preencher" (ver src/data/config.ts).
 * Os textos abaixo foram tirados do portfólio em PDF — nada foi inventado.
 */

/**
 * Categorias da Biblioteca. Para criar uma nova (ex.: 'Identidade Visual'),
 * acrescente aqui e na lista `categories` no fim do arquivo.
 */
export type Category = 'Trabalhos Acadêmicos' | 'Projetos Autorais'
export type Classification = 'Acadêmico' | 'Autoral' | 'Experimental' | 'Profissional'

export interface Piece {
  src: string
  /** Legenda curta mostrada abaixo da imagem e na galeria */
  caption: string
  /** Formato da peça — define o tamanho no layout editorial */
  shape: 'wide' | 'tall' | 'square'
  /** Etiquetas usadas para filtrar a Galeria */
  tags?: GalleryTag[]
}

export type GalleryTag = 'Peças publicitárias' | 'Manipulação' | 'Composição' | 'Estudo de cor' | 'Mockups'

export interface Project {
  slug: string
  title: string
  /** Linha curta abaixo do nome no card (ex.: "Campanha Copa 2026") */
  label: string
  category: Category
  classification: Classification
  year: string | null
  /** Até ~90 caracteres: aparece no card */
  summary: string
  cover: string
  /** Ajusta o recorte da capa (CSS object-position) */
  coverPosition?: string
  /** Cor de apoio usada na página do projeto */
  accent: string
  /** Aviso exibido no topo da página (marcas, fan art etc.) */
  disclaimer?: string
  context: string | null
  objective: string | null
  concept: { title?: string; text: string } | null
  development: string[] | null
  pieces: Piece[]
  tools: string[] | null
  credits: string | null
  /** Material de processo (rascunhos, referências, versões). Ainda vazio em todos. */
  process: Piece[]
}

const BRAND_DISCLAIMER =
  'Projeto acadêmico, desenvolvido como exercício. Não é uma campanha oficial nem foi encomendado pela marca.'
const FAN_ART_DISCLAIMER =
  'Projeto autoral, sem fins comerciais. As fotografias dos atletas pertencem aos seus respectivos autores.'

export const projects: Project[] = [
  {
    slug: 'heineken',
    title: 'Heineken',
    label: 'Campanha Copa 2026',
    category: 'Trabalhos Acadêmicos',
    classification: 'Acadêmico',
    year: '2025',
    summary: 'Campanha simulada para a Copa do Mundo de 2026, sem usar símbolos oficiais do torneio.',
    cover: '/images/projects/heineken/outdoor.webp',
    coverPosition: '30% 50%',
    accent: '#1f8a3b',
    disclaimer: BRAND_DISCLAIMER,
    context:
      'Neste trabalho, o desafio foi criar uma simulação de campanha da Heineken para a Copa do Mundo de 2026. Como a marca não era patrocinadora oficial do evento, a campanha não poderia utilizar elementos oficiais da competição, como a taça ou a bola da Copa.',
    objective:
      'Relacionar a Heineken ao universo do futebol sem depender dos símbolos oficiais da competição.',
    concept: {
      title: '“Clássicos ao lado de clássicos”',
      text: 'Aproximar a tradição da marca de elementos igualmente clássicos do futebol.',
    },
    development: [
      'Na primeira peça, a bola e a taça oficiais foram substituídas por uma bola de futebol clássica e uma medalha, criando uma associação com a história e a tradição do esporte. A peça foi pensada para veiculação em outdoor.',
      'Na segunda, a mesma ideia foi levada para o contexto da torcida: diferentes camisas e pessoas reunidas representam os clássicos do futebol ao lado de um clássico da cerveja. A peça foi pensada para as redes sociais.',
    ],
    pieces: [
      { src: '/images/projects/heineken/outdoor.webp', caption: 'Peça 1 — Outdoor', shape: 'wide', tags: ['Peças publicitárias'] },
      { src: '/images/projects/heineken/social.webp', caption: 'Peça 2 — Redes sociais', shape: 'square', tags: ['Peças publicitárias'] },
    ],
    tools: ['Adobe Photoshop'],
    credits: 'Conceito desenvolvido em dupla. Montagem e execução de todas as peças: Caio Caritato.',
    process: [],
  },
  {
    slug: 'ruffles',
    title: 'Ruffles',
    label: 'Estudo de cor',
    category: 'Trabalhos Acadêmicos',
    classification: 'Acadêmico',
    year: '2025',
    summary: 'Peça construída a partir de uma harmonia de divisão complementar definida no Adobe Color.',
    cover: '/images/projects/ruffles/peca.webp',
    coverPosition: '50% 55%',
    accent: '#1530e0',
    disclaimer: BRAND_DISCLAIMER,
    context:
      'O desafio era criar uma peça utilizando uma harmonia de cores definida pelo Adobe Color, trabalhando obrigatoriamente com três cores da paleta escolhida.',
    objective: 'Concluir o trabalho aplicando uma harmonia de cores definida no Adobe Color. A escolhida foi a divisão complementar.',
    concept: {
      title: '“A vida acontece em ondas”',
      text: 'Para a Ruffles, a escolha foi a harmonia de divisão complementar, partindo do azul, amarelo e laranja. A partir dessas cores, a composição busca movimento e remete visualmente às ondas, conectando a estética da peça ao conceito.',
    },
    development: [
      'Para reforçar a ideia, o próprio texto foi construído em curvas, fazendo com que a tipografia acompanhe o movimento do fundo em vez de funcionar apenas como informação. Assim, o conceito também aparece na construção visual da peça.',
    ],
    pieces: [
      { src: '/images/projects/ruffles/peca.webp', caption: '“A vida acontece em ondas — Viva essa onda”', shape: 'wide', tags: ['Estudo de cor', 'Peças publicitárias'] },
    ],
    tools: ['Adobe Photoshop', 'Adobe Color'],
    credits: 'Projeto individual — Caio Caritato.',
    process: [],
  },
  {
    slug: 'magnolia',
    title: 'Magnólia',
    label: 'Carnaval',
    category: 'Trabalhos Acadêmicos',
    classification: 'Acadêmico',
    year: '2025',
    summary: 'Campanha para a escola de samba Magnólia, mostrando sua atuação além dos desfiles.',
    cover: '/images/projects/magnolia/outdoor.webp',
    coverPosition: '55% 60%',
    accent: '#1f5fd1',
    disclaimer: 'Projeto acadêmico, desenvolvido como exercício. Não é uma campanha oficial da escola de samba.',
    context:
      'O desafio era desenvolver uma campanha para a escola de samba Magnólia. A partir da pesquisa sobre a escola, percebemos que sua atuação ia além do Carnaval, com projetos sociais voltados para crianças.',
    objective: 'Mostrar que a Magnólia também está presente na comunidade e atua para além dos desfiles.',
    concept: {
      title: '“Muito mais que Carnaval”',
      text: 'Para a Magnólia, o Carnaval é apenas uma parte de algo maior.',
    },
    development: [
      'Na direção de arte, a ideia foi representar esse lado da escola de forma próxima e positiva, trazendo crianças inseridas no universo do Carnaval e da bateria. A composição procura mostrar essa relação de maneira visual.',
      'Imagem feita para veiculação em outdoor.',
    ],
    pieces: [
      { src: '/images/projects/magnolia/outdoor.webp', caption: 'Outdoor — “Muito mais que Carnaval”', shape: 'wide', tags: ['Peças publicitárias', 'Composição'] },
    ],
    tools: ['Adobe Photoshop'],
    credits: 'Projeto em grupo. Caio Caritato: direção visual.',
    process: [],
  },
  {
    slug: 'bellingham',
    title: 'Bellingham',
    label: 'Image Making',
    category: 'Projetos Autorais',
    classification: 'Autoral',
    year: '2024',
    summary: 'Pôster esportivo construído a partir de diferentes momentos do jogador.',
    cover: '/images/projects/bellingham/poster.webp',
    coverPosition: '50% 18%',
    accent: '#b8962e',
    disclaimer: FAN_ART_DISCLAIMER,
    context: 'Projeto desenvolvido de forma autoral para um perfil pessoal dedicado à criação de conteúdo sobre futebol.',
    objective: null,
    concept: {
      text: 'Explorar a linguagem visual de pôsteres esportivos a partir de diferentes momentos de Bellingham, criando uma composição que transmitisse a personalidade e a presença do jogador.',
    },
    development: [
      'O trabalho se concentrou em composição, tratamento de imagem, tipografia e textura, buscando uma estética editorial que combinasse referências do futebol com uma linguagem mais gráfica.',
    ],
    pieces: [
      { src: '/images/projects/bellingham/poster.webp', caption: 'Bellingham — Real Madrid', shape: 'tall', tags: ['Manipulação', 'Composição'] },
    ],
    tools: ['Adobe Photoshop'],
    credits: 'Caio Caritato — criação e execução.',
    process: [],
  },
  {
    slug: 'mcdonalds',
    title: "McDonald's",
    label: 'Peça Publicitária',
    category: 'Trabalhos Acadêmicos',
    classification: 'Acadêmico',
    year: '2025',
    summary: 'Flyer promocional que comunica uma oferta de forma simples, rápida e descontraída.',
    cover: '/images/projects/mcdonalds/flyer.webp',
    coverPosition: '50% 60%',
    accent: '#d9480f',
    disclaimer: BRAND_DISCLAIMER,
    context:
      "O desafio foi criar uma peça promocional para o McDonald's, destacando uma oferta de maneira simples e chamativa.",
    objective:
      'Exercício de harmonia de cores: criar a peça a partir de uma paleta definida no Adobe Color. Por isso as cores não seguem necessariamente as oficiais da marca.',
    concept: {
      title: '“Economéqui — Menu do Méqui que compensa demais”',
      text: 'Reforçar a proposta de um menu que “compensa demais”.',
    },
    development: [
      'Na direção de arte, a ideia de economia é comunicada de forma descontraída, com uma composição que dá destaque aos produtos e ao preço da oferta.',
      'O resultado foi um flyer pensado para comunicar rapidamente a promoção.',
    ],
    pieces: [
      { src: '/images/projects/mcdonalds/flyer.webp', caption: 'Flyer — Economéqui', shape: 'wide', tags: ['Peças publicitárias'] },
    ],
    tools: ['Adobe Photoshop'],
    credits: 'Projeto individual — Caio Caritato.',
    process: [],
  },
  {
    slug: 'ccrj-lab',
    title: 'CCRJ Lab',
    label: 'Campanha integrada',
    category: 'Trabalhos Acadêmicos',
    classification: 'Acadêmico',
    year: '2025',
    summary: 'Projeto Integrado: campanha que apresenta o CCRJ Lab a jovens criativos e microempreendedores.',
    cover: '/images/projects/ccrj-lab/cover.webp',
    coverPosition: '50% 30%',
    accent: '#5b0fd6',
    disclaimer: 'Projeto acadêmico (Projeto Integrado). Não é uma campanha oficial do CCRJ Lab.',
    context:
      'O desafio era desenvolver uma campanha para divulgar o CCRJ Lab, mostrando o projeto como uma oportunidade de desenvolvimento para jovens universitários criativos e microempreendedores.',
    objective: 'Transmitir a ideia de que o CCRJ Lab pode ajudar a sua startup a crescer, mas que o futuro do negócio depende de quem o conduz: quem rega os projetos hoje colhe os frutos amanhã.',
    concept: {
      title: '“Você cultiva o seu futuro. Nós apenas ajudamos.”',
      text: 'O cultivo como metáfora para o desenvolvimento de ideias, talentos e projetos.',
    },
    development: [
      'Na peça 2, a ideia é representada visualmente por uma pessoa regando uma árvore, reforçando a relação entre o cuidado necessário para fazer algo crescer e o papel do CCRJ Lab nesse processo. O desenvolvimento parte de quem tem a ideia, enquanto o CCRJ Lab oferece o suporte para ajudá-la a crescer.',
      'A peça funciona como um flyer informativo: o conceito na frente e, no verso, informações sobre o CCRJ Lab e a proposta do projeto. Também foi adaptada para redes sociais e outdoor.',
    ],
    pieces: [
      { src: '/images/projects/ccrj-lab/peca-2.webp', caption: 'Peça 2 — Frente', shape: 'wide', tags: ['Peças publicitárias'] },
      { src: '/images/projects/ccrj-lab/verso.webp', caption: 'Peça 2.1 — Verso (redes sociais e outdoor)', shape: 'wide', tags: ['Peças publicitárias'] },
      { src: '/images/projects/ccrj-lab/redes-sociais.webp', caption: 'Aplicação em redes sociais', shape: 'wide', tags: ['Mockups'] },
      { src: '/images/projects/ccrj-lab/mockup-frente.webp', caption: 'Mockup — totem digital (frente)', shape: 'wide', tags: ['Mockups'] },
      { src: '/images/projects/ccrj-lab/mockup-verso.webp', caption: 'Mockup — totem digital (verso)', shape: 'wide', tags: ['Mockups'] },
    ],
    tools: ['Adobe Photoshop'],
    credits: 'Projeto em grupo (Projeto Integrado). Caio Caritato: direção visual, em parceria com outro integrante.',
    process: [],
  },
  {
    slug: 'classico-dos-milhoes',
    title: 'Clássico dos Milhões',
    label: 'Image Making',
    category: 'Projetos Autorais',
    classification: 'Autoral',
    year: '2023',
    summary: 'Pôster sobre a rivalidade entre Flamengo e Vasco e a atmosfera do futebol carioca.',
    cover: '/images/projects/classico-dos-milhoes/poster.webp',
    coverPosition: '50% 25%',
    accent: '#b3261e',
    disclaimer: FAN_ART_DISCLAIMER,
    context:
      'Projeto desenvolvido de forma autoral a partir da rivalidade entre Flamengo e Vasco, explorando a identidade visual do clássico e a atmosfera do futebol carioca.',
    objective: null,
    concept: {
      text: 'Uma composição construída a partir da sobreposição de diferentes jogadores e elementos relacionados ao Rio de Janeiro, criando uma estética de pôster esportivo.',
    },
    development: [
      'O trabalho se concentrou em composição, manipulação de imagens, tipografia e textura, buscando transmitir a intensidade e a história do confronto.',
    ],
    pieces: [
      { src: '/images/projects/classico-dos-milhoes/poster.webp', caption: 'Clássico dos Milhões — Flamengo x Vasco', shape: 'tall', tags: ['Manipulação', 'Composição'] },
    ],
    tools: ['Adobe Photoshop'],
    credits: 'Caio Caritato — criação e execução.',
    process: [],
  },
  {
    slug: 'tiquinho-soares',
    title: 'Tiquinho Soares',
    label: 'Image Making',
    category: 'Projetos Autorais',
    classification: 'Autoral',
    year: '2023',
    summary: 'Pôster com estética esportiva intensa, centrado em diferentes momentos do jogador.',
    cover: '/images/projects/tiquinho-soares/poster.webp',
    coverPosition: '50% 15%',
    accent: '#3a3a3a',
    disclaimer: FAN_ART_DISCLAIMER,
    context:
      'Projeto desenvolvido de forma autoral para explorar a identidade visual do Botafogo, através de uma composição centrada em diferentes momentos do jogador Tiquinho Soares, destaque da equipe na época.',
    objective: null,
    concept: {
      text: 'Criar uma peça com estética esportiva mais intensa.',
    },
    development: [
      'Sobreposição de imagens, tipografia, textura e tratamento fotográfico para construir profundidade e destacar a presença do jogador.',
    ],
    pieces: [
      { src: '/images/projects/tiquinho-soares/poster.webp', caption: 'Tiquinho Soares — Botafogo', shape: 'tall', tags: ['Manipulação', 'Composição'] },
    ],
    tools: ['Adobe Photoshop'],
    credits: 'Caio Caritato — criação e execução.',
    process: [],
  },
]

export const categories: Category[] = ['Trabalhos Acadêmicos', 'Projetos Autorais']

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug)
}

// Ajusta os caminhos das imagens para o local onde o site estiver hospedado
for (const p of projects) {
  p.cover = asset(p.cover)
  p.pieces.forEach((pc) => (pc.src = asset(pc.src)))
  p.process.forEach((pc) => (pc.src = asset(pc.src)))
}
