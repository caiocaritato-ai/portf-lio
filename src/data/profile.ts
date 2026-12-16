import { asset } from '../lib/asset'
/**
 * DADOS PESSOAIS
 * ------------------------------------------------------------------
 * Tudo o que aparece sobre você no site sai deste arquivo.
 * Campos com `null` aparecem como "A preencher" enquanto
 * SHOW_PENDING_HINTS (em src/data/config.ts) estiver ligado.
 */

export const profile = {
  firstName: 'Caio',
  fullName: 'Caio Caritato',
  alias: 'Caioba',

  hero: {
    title: 'Olá, sou Caio!',
    subtitle: 'Estudante de Publicidade e Propaganda na ESPM Rio.',
    description:
      'Tenho interesse em criação publicitária, direção de arte e comunicação visual. Gosto de explorar diferentes referências e transformar ideias em soluções visuais.',
    interests: [
      { id: 'criacao', label: 'Criação' },
      { id: 'musica', label: 'Música' },
      { id: 'futebol', label: 'Futebol' },
      { id: 'arte', label: 'Arte' },
    ] as const,
  },

  /**
   * AVATAR NO ESTILO MII
   * Enquanto for `null`, o site desenha o avatar vetorial (src/components/MiiAvatar.tsx).
   * Para usar a sua própria arte: salve em /public/images/profile/mii-avatar.png
   * e troque para '/images/profile/mii-avatar.png'.
   */
  avatarImage: '/images/profile/mii-avatar.png' as string | null,

  /**
   * IMAGEM DECORATIVA (lado direito da apresentação)
   * Enquanto for `null`, o site desenha a estrela dourada original (src/components/DecorStar.tsx).
   * Para usar outra imagem: salve em /public/images/decor/ e informe o caminho aqui.
   */
  decorImage: '/images/decor/estrela.webp' as string | null,

  /** Foto real usada na página "Sobre mim". Extraída do portfólio em PDF — substitua por uma versão em alta. */
  photo: '/images/profile/profile-photo.webp',

  about: {
    paragraphs: [
      'Sou o Caio Caritato, estudante de Publicidade e Propaganda na ESPM Rio. O que mais me interessa na publicidade é a criação: o caminho entre um briefing, uma ideia e a imagem que comunica essa ideia.',
      'Comecei no Photoshop antes da faculdade, por conta própria, montando pôsteres de futebol para um perfil pessoal. Sem briefing e sem cliente, era ali que eu testava composição, tratamento de imagem, tipografia e textura.',
      'Na graduação, passei a levar esse repertório para campanhas — pensando em conceito, público e meio de veiculação. Hoje sigo me aprofundando no Photoshop, estudando Illustrator e buscando uma oportunidade para aprender dentro de um time de criação.',
    ],
    interests: ['Futebol', 'Música', 'Arte', 'Cultura visual', 'Pôsteres esportivos', 'Cultura urbana'],
    professionalInterests: ['Criação publicitária', 'Direção de arte', 'Branding', 'Comunicação visual'],
  },

  education: [
    {
      course: 'Publicidade e Propaganda',
      institution: 'ESPM Rio',
      period: 'Previsão de conclusão: 2028.2' as string | null,
    },
    {
      course: 'Inglês',
      institution: 'Cultura Inglesa',
      period: 'Concluído em 2025' as string | null,
    },
  ],

  tools: [
    { name: 'Adobe Photoshop', level: 'Boa familiaridade', value: 3 },
    { name: 'Adobe Illustrator', level: 'Em desenvolvimento', value: 2 },
    { name: 'Adobe After Effects', level: 'Em desenvolvimento', value: 2 },
    { name: 'Excel', level: 'Conhecimento básico', value: 1 },
  ],

  skills: [
    'Criação publicitária',
    'Desenvolvimento de conceitos criativos',
    'Composição visual',
    'Tipografia',
    'Tratamento e manipulação de imagem',
    'Criação de peças gráficas',
    'Fundamentos de branding e identidade visual',
    'Noções de planejamento de campanhas',
  ],

  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Avançado' },
  ],

  /** Experiências e atividades. Só o que é real — `period` e `description` são opcionais. */
  experience: [
    {
      role: 'Núcleo do Diretório Acadêmico',
      company: 'ESPM Rio',
      description: 'Apoio à comunicação visual e criação de materiais gráficos.',
    },
    {
      role: 'Designer freelancer',
      company: 'Projetos pontuais',
      // description: 'Tipos de trabalho (ex.: posts, identidade visual, flyers)',
    },
  ] as { role: string; company: string; period?: string; description?: string }[],

  /**
   * CURRÍCULO EM PDF
   * Coloque o arquivo em /public/curriculo.pdf e troque `null` por '/curriculo.pdf'.
   */
  resumePdf: '/curriculo.pdf' as string | null,

  contact: {
    email: 'caiocaritato@gmail.com',
    /** URL completa do perfil, ex.: 'https://www.linkedin.com/in/seu-usuario' */
    linkedin: 'https://www.linkedin.com/in/caio-caritato-0306b935b' as string | null,
    linkedinLabel: 'Caio Caritato',
    instagram: 'https://www.instagram.com/caioba.designer',
    instagramLabel: '@caioba.designer',
    /** URL do Behance — não usado por enquanto (fica oculto) */
    behance: null as string | null,
    /** Telefone/WhatsApp exibido no site. Para esconder, troque por null. */
    phone: '+55 21 98837-6236' as string | null,
    location: 'Niterói, RJ',
  },
}

export type Profile = typeof profile

// Ajusta os caminhos dos arquivos para o local onde o site estiver hospedado
profile.photo = asset(profile.photo)
profile.avatarImage = asset(profile.avatarImage)
profile.decorImage = asset(profile.decorImage)
profile.resumePdf = asset(profile.resumePdf)
