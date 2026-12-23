export type FocusArea = 'dinheiro' | 'amor' | 'saude' | 'todas';

export interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
  focusArea?: FocusArea;
}

export interface BookChapterItem {
  code: string;
  title: string;
  description: string;
}

export interface QuizStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle?: string;
  type: 'choice' | 'info' | 'video' | 'contents' | 'proof';
  options?: QuizOption[];
  body?: string[];
  punchlineIndex?: number;
  highlights?: string[];
  secrecyNotice?: string;
  chapters?: BookChapterItem[];
  bookSpecs?: {label: string; value: string}[];
  imageUrl?: string;
  imageAlt?: string;
  videoUrl?: string;
  videoPosterUrl?: string;
  proofImages?: {src: string; alt: string}[];
}

export interface QuizAnswers {
  gender?: 'homem' | 'mulher';
  goal?: FocusArea;
  situation?: string;
  familiarity?: string;
  format?: string;
  commitment?: string;
}

export const FOCUS_AREA_NOTES: Record<FocusArea, string> = {
  dinheiro:
    'Inclui os capítulos clássicos voltados à abertura de caminhos, trabalho e estabilidade financeira.',
  amor:
    'Inclui os ensinamentos e preces tradicionais sobre relacionamentos, firmeza afetiva e união.',
  saude:
    'Reúne as orações históricas de proteção, fortalecimento espiritual e afastamento de energias pesadas.',
  todas:
    'Traz o Livro da Capa Preta completo, reunindo dinheiro, amor, saúde e proteção em um só exemplar.',
};

export const QUIZ_STEPS: QuizStep[] = [
  {
    id: 'gender',
    stepNumber: 1,
    title: 'Você é homem ou mulher?',
    type: 'choice',
    options: [
      {
        id: 'homem',
        label: 'Homem',
      },
      {
        id: 'mulher',
        label: 'Mulher',
      },
    ],
  },
  {
    id: 'goal',
    stepNumber: 2,
    title: 'Em qual área você mais precisa de ajuda hoje?',
    subtitle: 'Escolha a área que você mais quer fortalecer com a leitura do Livro da Capa Preta.',
    type: 'choice',
    options: [
      {
        id: 'dinheiro',
        label: 'Dinheiro',
        sublabel: 'Abertura de caminhos, trabalho e estabilidade financeira',
        focusArea: 'dinheiro',
      },
      {
        id: 'amor',
        label: 'Amor',
        sublabel: 'Relacionamentos, firmeza afetiva e reconstrução de laços',
        focusArea: 'amor',
      },
      {
        id: 'saude',
        label: 'Saúde',
        sublabel: 'Proteção, fortalecimento e afastamento de energias pesadas',
        focusArea: 'saude',
      },
      {
        id: 'todas',
        label: 'Todas, preciso de ajuda em todas as áreas',
        sublabel: 'Dinheiro, amor, saúde e proteção',
        focusArea: 'todas',
      },
    ],
  },
  {
    id: 'situation',
    stepNumber: 3,
    title: 'O que mais tem pesado na sua rotina ultimamente?',
    subtitle: 'Identificar o cenário atual mostra quais capítulos fazem mais diferença na sua leitura.',
    type: 'choice',
    options: [
      {
        id: 'travado',
        label: 'Caminhos travados e falta de avanço',
        sublabel: 'Você se esforça, mas parece que tudo demora a andar',
      },
      {
        id: 'inveja',
        label: 'Ambiente pesado ou inveja por perto',
        sublabel: 'Cansaço inexplicável, intrigas e gente torcendo contra',
      },
      {
        id: 'decisao',
        label: 'Fase de decisões difíceis e incertezas',
        sublabel: 'Necessidade de clareza, firmeza e resguardo antes de agir',
      },
      {
        id: 'conhecimento',
        label: 'Vontade de conhecer a obra completa',
        sublabel: 'Curiosidade em ler o verdadeiro Capa Preta sem cortes',
      },
    ],
  },
  {
    id: 'familiarity',
    stepNumber: 4,
    title: 'Você já conhece o Livro da Capa Preta de São Cipriano?',
    subtitle: 'Essa obra é uma das mais antigas e comentadas da tradição popular em língua portuguesa.',
    type: 'choice',
    options: [
      {
        id: 'conheco',
        label: 'Sim, já conheço a fama do Capa Preta',
        sublabel: 'Quero guardar minha própria edição digital completa',
      },
      {
        id: 'ouvi_falar',
        label: 'Já ouvi falar, mas nunca li inteiro',
        sublabel: 'Quero finalmente descobrir o que realmente está no livro',
      },
      {
        id: 'trechos',
        label: 'Só vi trechos soltos na internet',
        sublabel: 'Busco uma edição fiel, organizada e fácil de consultar',
      },
      {
        id: 'primeira_vez',
        label: 'É meu primeiro contato com a obra',
        sublabel: 'Prefiro começar direto pela versão clássica e clara',
      },
    ],
  },
  {
    id: 'capa_preta_info',
    stepNumber: 5,
    title: 'Por que o Livro da Capa Preta atravessou gerações?',
    subtitle: 'Entenda o que torna esta edição diferente de trechos soltos espalhados pela internet.',
    type: 'info',
    imageUrl: '/media/etapa5-capa-preta.jpg',
    imageAlt: 'Capa do livro São Cipriano, O Bruxo, Capa Preta',
    body: [
      'A maioria das pessoas só conhece frases picadas ou uma única oração perdida na internet. O verdadeiro Livro da Capa Preta de São Cipriano vai muito além disso: ele reúne séculos de tradição sobre proteção espiritual, quebra de inveja, abertura de caminhos, prosperidade e orações para momentos decisivos.',
      'Cada capítulo foi mantido com linguagem clara e leitura organizada para você consultar diretamente no celular, sem precisar ficar procurando pedaços incompletos ou versões confusas.',
      'Sem cortes. Sem trechos soltos. O livro completo na palma da sua mão.',
      'Ao ter a obra inteira em mãos, você consulta o capítulo certo sempre que precisa de firmeza, proteção ou direção para sua casa, seu trabalho e sua vida pessoal, com acesso vitalício e sigilo absoluto.',
    ],
    punchlineIndex: 2,
    secrecyNotice:
      'Você pode ler o Livro da Capa Preta de São Cipriano sem medo. É uma obra clássica e tradicional, organizada de forma clara e respeitosa para consulta pessoal. Não há nada de perigoso na leitura: basta abrir no seu celular e estudar cada capítulo no seu ritmo, com total tranquilidade.',
    highlights: [
      'Edição digital completa em PDF',
      'Orações, proteção e abertura de caminhos',
      'Leitura privada no celular em qualquer lugar',
    ],
  },
  {
    id: 'video_capa_preta',
    stepNumber: 6,
    title: 'Assista antes de continuar',
    subtitle: 'Um relato rápido sobre o respeito e a força do Livro da Capa Preta de São Cipriano.',
    type: 'video',
    videoUrl: '/media/etapa6-video.mp4',
    videoPosterUrl: '/media/etapa6-poster.jpg',
  },
  {
    id: 'chapters_preview',
    stepNumber: 7,
    title: 'O que você encontra dentro do Livro da Capa Preta',
    subtitle: 'Uma edição estruturada por temas para consulta rápida no dia a dia.',
    type: 'contents',
    chapters: [
      {
        code: '01',
        title: 'Orações e Preces Clássicas de Proteção',
        description:
          'As preces tradicionais mais buscadas para blindar a mente, a casa e a família contra energias negativas.',
      },
      {
        code: '02',
        title: 'Abertura de Caminhos e Prosperidade',
        description:
          'Capítulos dedicados a destravar trabalho, negócios, finanças e novas oportunidades com firmeza.',
      },
      {
        code: '03',
        title: 'Afastamento de Inveja e Demandas',
        description:
          'Leituras diretas para cortar olho gordo, intrigas e influências que drenam sua paz.',
      },
      {
        code: '04',
        title: 'Tradição Antiga, Vínculos e Sabedoria',
        description:
          'Os textos históricos sobre harmonia pessoal, relações, simbologia clássica e postura reservada.',
      },
    ],
    bookSpecs: [
      {label: 'Formato', value: 'PDF Digital'},
      {label: 'Acesso', value: 'Vitalício'},
      {label: 'Entrega', value: 'Imediata'},
      {label: 'Garantia', value: '7 Dias'},
    ],
  },
  {
    id: 'format',
    stepNumber: 8,
    title: 'Como você prefere acessar o seu livro?',
    subtitle: 'O arquivo foi formatado para manter leitura nítida em qualquer tela.',
    type: 'choice',
    options: [
      {
        id: 'celular',
        label: 'No celular, com leitura discreta',
        sublabel: 'Abra direto pelo WhatsApp ou leitor de PDF do aparelho',
      },
      {
        id: 'computador',
        label: 'No computador ou tablet',
        sublabel: 'Tela maior para estudar cada capítulo com calma',
      },
      {
        id: 'ambos',
        label: 'Salvar nos dois aparelhos',
        sublabel: 'Ter o livro sempre guardado como consulta permanente',
      },
      {
        id: 'imprimir',
        label: 'Imprimir os trechos principais',
        sublabel: 'Arquivo pronto para consulta pessoal e privada',
      },
    ],
  },
  {
    id: 'social_proof',
    stepNumber: 9,
    title: 'Relatos de quem já recebeu',
    subtitle: 'Veja algumas mensagens enviadas por pessoas que receberam e leram o conteúdo.',
    type: 'proof',
    proofImages: [
      {src: '/media/proof-1.jpg', alt: 'Relato de cliente no WhatsApp 1'},
      {src: '/media/proof-2.jpg', alt: 'Relato de cliente no WhatsApp 2'},
      {src: '/media/proof-3.jpg', alt: 'Relato de cliente no WhatsApp 3'},
      {src: '/media/proof-4.jpg', alt: 'Relato de cliente no WhatsApp 4'},
      {src: '/media/proof-5.jpg', alt: 'Relato de cliente no WhatsApp 5'},
    ],
  },
];
