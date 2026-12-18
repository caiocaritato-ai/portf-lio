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
  /** Se a peça for um vídeo: caminho do .mp4 (o `src` vira a imagem de capa do player) */
  video?: string
  /** Opcional: largura em colunas (de 6) na página do projeto, quando o layout automático não servir */
  cols?: 2 | 3 | 4 | 6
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
  /** Opcional: versão da capa só para o card, quando o selo cobrir algo importante */
  cardCover?: string
  /** Ajusta o recorte da capa (CSS object-position) */
  coverPosition?: string
  /** Vídeo curto, leve e sem som que toca no card quando o mouse passa por cima */
  previewVideo?: string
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
  /** Material de processo (rascunhos, referências, versões). Aparece na seção "Processo". */
  process: Piece[]
  /** Texto que acompanha as imagens de processo */
  processText?: string
  /** Desdobramentos menores, mostrados com discrição no fim da página ("Mais da campanha") */
  extras?: Piece[]
}

const BRAND_DISCLAIMER =
  'Projeto acadêmico, desenvolvido como exercício. Não é uma campanha oficial nem foi encomendado pela marca.'
const FAN_ART_DISCLAIMER =
  'Projeto autoral, sem fins comerciais. As fotografias dos atletas pertencem aos seus respectivos autores.'

export const projects: Project[] = [
  {
    slug: 'grag-queen',
    title: 'Grag Queen',
    label: 'Campanha GREGORY',
    category: 'Trabalhos Acadêmicos',
    classification: 'Acadêmico',
    year: '2026',
    summary: 'Campanha que usa o pôr do sol para apresentar as duas versões de uma mesma artista.',
    cover: '/images/projects/grag-queen/capa.webp',
    cardCover: '/images/projects/grag-queen/capa-card.webp',
    coverPosition: '50% 0%',
    previewVideo: '/videos/grag-queen/previa.mp4',
    accent: '#6a24b8',
    disclaimer:
      'Projeto acadêmico (Projeto Integrado). Não é uma campanha oficial da artista nem da gravadora. O álbum GREGORY é uma proposta do grupo. As pessoas nas imagens e nos vídeos foram geradas por IA e representam a artista.',
    context:
      'Grag Queen venceu o Queen of the Universe e apresenta o Drag Race Brasil, mas quer ser reconhecida como cantora. O projeto partiu de uma conversa com a artista e de 12 entrevistas com consumidores de pop, fãs e não fãs. O talento dela era reconhecido, mas não bastava para que continuassem ouvindo. Resumimos assim: ela chega, mas não fica.',
    objective:
      'Transformar reconhecimento em vínculo: fazer o público se enxergar na história da artista, e não apenas admirar seu talento.',
    concept: {
      title: '“Existem versões nossas que só aparecem depois do pôr do sol.”',
      text: 'Todo mundo tem uma versão que a rotina conhece e outra que só aparece quando se sente livre. O dia é a superfície, a noite é a profundidade e o pôr do sol é o horizonte, o instante em que as duas se encontram.',
    },
    development: [
      'O pôr do sol organiza a campanha inteira. A paleta acompanha o relógio: laranja de dia, roxo à noite e as duas cores juntas no horizonte.',
      'Na capa, a linha da água separa as duas versões: em cima, o verão; no reflexo, a noite. Os três pôsteres contam a mesma passagem em etapas. Nas ruas, um painel digital conta os minutos até o pôr do sol e muda quando ele acontece.',
      'No vídeo principal, pessoas comuns saem da rotina e encontram, à noite, uma versão mais livre de si. No teaser, Gregory mergulha no mar ao fim da tarde e emerge como Grag Queen.',
    ],
    pieces: [
      { src: '/images/projects/grag-queen/capa.webp', caption: 'Capa do álbum GREGORY', shape: 'square', cols: 4, tags: ['Peças publicitárias', 'Composição'] },
      { src: '/images/projects/grag-queen/superficie.webp', caption: 'Pôster 1: Superfície, o dia', shape: 'tall', cols: 2, tags: ['Peças publicitárias', 'Composição'] },
      { src: '/images/projects/grag-queen/horizonte.webp', caption: 'Pôster 2: Horizonte, o encontro', shape: 'tall', cols: 2, tags: ['Peças publicitárias', 'Composição'] },
      { src: '/images/projects/grag-queen/profundidade.webp', caption: 'Pôster 3: Profundidade, a noite', shape: 'tall', cols: 2, tags: ['Peças publicitárias', 'Composição'] },
      { src: '/images/projects/grag-queen/painel.webp', caption: 'Painel digital: antes e depois do pôr do sol', shape: 'wide', cols: 6, tags: ['Peças publicitárias', 'Mockups'] },
      {
        src: '/images/projects/grag-queen/video-principal.webp',
        video: '/videos/grag-queen/video-principal.mp4',
        caption: 'Vídeo principal (78 s, com som)',
        shape: 'wide',
        cols: 4,
      },
      {
        src: '/images/projects/grag-queen/teaser.webp',
        video: '/videos/grag-queen/teaser.mp4',
        caption: 'Teaser do mergulho (24 s, com som)',
        shape: 'tall',
        cols: 2,
      },
    ],
    tools: [
      'Adobe Photoshop',
      'Adobe Premiere',
      'ChatGPT (geração de imagens)',
      'Google Flow (geração de vídeo)',
      'Claude (apoio na direção de arte, mockups e finalização dos vídeos)',
    ],
    credits:
      'Projeto em grupo (Projeto Integrado). Caio Caritato: liderança do projeto, direção criativa e direção de arte; nos vídeos, ideia, geração das cenas e acompanhamento da edição. Pesquisa, desenvolvimento e edição original dos vídeos em conjunto com o grupo. Releitura visual de Caio Caritato, dezembro de 2026.',
    processText:
      'A campanha original é de junho de 2026. Esta é uma releitura de dezembro do mesmo ano. O conceito e o slogan são os mesmos. O que mudou foi a direção de arte: uma única tipografia, cinco cores, a mesma personagem na capa e nos pôsteres, e painéis só com mar, título e contagem.',
    process: [
      { src: '/images/projects/grag-queen/antes-posteres.webp', caption: 'Pôsteres: antes (junho)', shape: 'wide', cols: 3 },
      { src: '/images/projects/grag-queen/depois-posteres.webp', caption: 'Pôsteres: depois (dezembro)', shape: 'wide', cols: 3 },
    ],
    extras: [
      { src: '/images/projects/grag-queen/vinil.webp', caption: 'Vinil duplo: lado A, Superfície; lado B, Profundidade', shape: 'wide', cols: 2 },
      { src: '/images/projects/grag-queen/sunset-session.webp', caption: 'Sunset Session: show gratuito na praia, com o álbum lançado quando o sol se põe', shape: 'wide', cols: 2 },
      { src: '/images/projects/grag-queen/trend.webp', caption: 'Trend #DepoisDoPôrDoSol: o público mostra as próprias versões', shape: 'wide', cols: 2 },
    ],
  },
  {
    slug: 'stone',
    title: 'Stone',
    label: 'Vídeo · Central de BUGS',
    category: 'Trabalhos Acadêmicos',
    classification: 'Acadêmico',
    year: '2026',
    summary: 'Vídeo de employer branding que apresenta a Stone a universitários com a linguagem de uma interface de computador.',
    cover: '/images/projects/stone/capa.webp',
    coverPosition: '50% 50%',
    previewVideo: '/videos/stone/central-de-bugs-previa.mp4',
    accent: '#1d7a46',
    disclaimer: 'Projeto acadêmico (Projeto Integrado). Não é uma campanha oficial nem foi encomendado pela marca.',
    context:
      'Trabalho acadêmico de planejamento de comunicação para a Stone, previsto para 2027 e 2028. Uma das frentes do briefing era o Employer Branding: a Stone queria entrar no radar de carreira dos universitários antes mesmo da busca por estágio, e ser lembrada não só pelas maquininhas, mas como um lugar para aprender, assumir responsabilidades e se desenvolver rápido.',
    objective:
      'Traduzir o posicionamento da Stone como marca empregadora, “É pra quem faz”, em uma peça curta e próxima da linguagem do público universitário.',
    concept: {
      title: 'Central de BUGS: “Erro? Não. É processo.”',
      text: 'O vídeo usa a estética de uma interface de computador antiga, com janelas, botão de START e barras de carregamento, para mostrar o desenvolvimento profissional como algo em andamento: habilidades em desenvolvimento, oportunidades encontradas e o erro tratado como parte do caminho. O encerramento traz a assinatura “Stone. É pra quem faz.”',
    },
    development: [
      'Animação de 20 segundos em formato horizontal, construída em telas sequenciais: a tela de início, duas etapas de “carregando” sobre imagens de pessoas trabalhando, a janela PROCESSO.EXE e o encerramento com a marca.',
      'Fotografias do banco gratuito Pexels e trilha sonora de banco de música.',
    ],
    pieces: [
      {
        src: '/images/projects/stone/capa.webp',
        video: '/videos/stone/central-de-bugs.mp4',
        caption: 'Vídeo — Central de BUGS (20 s, com som)',
        shape: 'wide',
      },
    ],
    tools: ['Adobe After Effects', 'Adobe Photoshop', 'Claude (apoio na criação de imagens)'],
    credits:
      'Projeto em grupo (Projeto Integrado). Caio Caritato: participação na criação do conceito criativo; animação e edição de todo o vídeo no After Effects.',
    process: [],
  },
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
    disclaimer: 'Projeto acadêmico (Projeto Integrado). Não é uma campanha oficial da escola de samba.',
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
    credits: 'Projeto em grupo (Projeto Integrado). Caio Caritato: direção visual.',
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
  if (p.cardCover) p.cardCover = asset(p.cardCover)
  if (p.previewVideo) p.previewVideo = asset(p.previewVideo)
  p.pieces.forEach((pc) => {
    pc.src = asset(pc.src)
    if (pc.video) pc.video = asset(pc.video)
  })
  p.process.forEach((pc) => (pc.src = asset(pc.src)))
  p.extras?.forEach((pc) => (pc.src = asset(pc.src)))
}
