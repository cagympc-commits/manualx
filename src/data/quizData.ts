export type GoalType = 'reconquista' | 'conquista' | 'reacender' | 'proteger';

export interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
  goalWeight?: GoalType;
}

export interface QuizStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle?: string;
  type: 'choice' | 'names' | 'info' | 'video' | 'social_proof';
  options?: QuizOption[];
  body?: string[];
  highlights?: string[];
  secrecyNotice?: string;
  videoUrl?: string;
  videoPosterUrl?: string;
  videoFallbackUrl?: string;
  imageUrl?: string;
  imageFallbackUrl?: string;
  imageAlt?: string;
  proofImages?: {
    url: string;
    fallbackUrl?: string;
    alt: string;
  }[];
}

export interface QuizAnswers {
  gender?: 'homem' | 'mulher';
  goal?: GoalType;
  goalLabel?: string;
  contact?: string;
  duration?: string;
  emotion?: string;
  familiarity?: string;
  userName: string;
  targetName: string;
  commitment?: string;
}

export interface DiagnosisProfile {
  headline: string;
  summary: string;
  blockingPattern: string;
  chapterTitle: string;
  chapterFocus: string;
  timelineExpectation: string;
  pillars: {
    code: string;
    title: string;
    description: string;
  }[];
}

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
    title: 'Qual é o seu objetivo principal hoje?',
    subtitle: 'Selecione o cenário que melhor descreve o que você deseja alcançar nos próximos dias.',
    type: 'choice',
    options: [
      {
        id: 'reconquista',
        label: 'Reconquistar um ex-amor ou alguém que se afastou',
        sublabel: 'Retomar a conexão mesmo após silêncio, desgaste ou término recente',
        goalWeight: 'reconquista',
      },
      {
        id: 'conquista',
        label: 'Conquistar alguém que ainda não corresponde',
        sublabel: 'Despertar atração genuína e virar prioridade na mente dessa pessoa',
        goalWeight: 'conquista',
      },
      {
        id: 'reacender',
        label: 'Reacender o desejo em um vínculo esfriado',
        sublabel: 'Recuperar a intensidade, a procura e a entrega de antes',
        goalWeight: 'reacender',
      },
      {
        id: 'proteger',
        label: 'Afastar interferências e firmar o compromisso',
        sublabel: 'Blindar a relação contra terceiros e inseguranças externas',
        goalWeight: 'proteger',
      },
    ],
  },
  {
    id: 'contact',
    stepNumber: 3,
    title: 'Como está o contato entre vocês neste momento?',
    subtitle: 'O nível atual de abertura define qual sequência inicial do Manual deve ser aplicada.',
    type: 'choice',
    options: [
      {
        id: 'bloqueado',
        label: 'Sem contato nenhum ou bloqueado nas redes',
        sublabel: 'Silêncio total ou distância rígida sem respostas',
      },
      {
        id: 'frio',
        label: 'Conversas curtas, secas ou apenas por obrigação',
        sublabel: 'Responde por educação, mas evita prolongar o assunto',
      },
      {
        id: 'amizade',
        label: 'Conversam bem, mas sem avanço afetivo',
        sublabel: 'Presos na zona de amizade ou cordialidade distante',
      },
      {
        id: 'instavel',
        label: 'Relação de idas e vindas constantes',
        sublabel: 'Momentos de proximidade seguidos por sumiços repentinos',
      },
    ],
  },
  {
    id: 'duration',
    stepNumber: 4,
    title: 'Há quanto tempo essa situação se estende?',
    subtitle: 'O tempo de afastamento ou espera ajusta a intensidade da abordagem recomendada.',
    type: 'choice',
    options: [
      {
        id: 'menos_30',
        label: 'Menos de 30 dias',
        sublabel: 'Cenário recente, com memória emocional ainda imediata',
      },
      {
        id: '1_a_6_meses',
        label: 'Entre 1 e 6 meses',
        sublabel: 'Tempo suficiente para criar barreiras de orgulho e rotina',
      },
      {
        id: 'mais_6_meses',
        label: 'Entre 6 meses e 2 anos',
        sublabel: 'Vínculo adormecido que exige quebra de padrão para despertar',
      },
      {
        id: 'anos',
        label: 'Mais de 2 anos de história ou espera',
        sublabel: 'Ligação profunda que nunca foi totalmente encerrada',
      },
    ],
  },
  {
    id: 'emotion',
    stepNumber: 5,
    title: 'O que mais pesa nos seus pensamentos hoje?',
    subtitle: 'Identificar o ponto de tensão evita atitudes impulsivas que afastam ainda mais.',
    type: 'choice',
    options: [
      {
        id: 'medo_terceiros',
        label: 'Receio de que outra pessoa ocupe o seu lugar',
        sublabel: 'Urgência em retomar espaço antes que o vínculo esfrie de vez',
      },
      {
        id: 'ansiedade',
        label: 'Ansiedade ao esperar mensagens que não chegam',
        sublabel: 'Sensação de desgaste por sempre dar o primeiro passo',
      },
      {
        id: 'orgulho',
        label: 'Orgulho ferido após tentativas sem retorno',
        sublabel: 'Vontade de agir, mas medo de parecer insistente ou vulnerável',
      },
      {
        id: 'certeza',
        label: 'Certeza de que existe sentimento, mas algo trava',
        sublabel: 'Sinais sutis de que a outra parte também sente, mas resiste',
      },
    ],
  },
  {
    id: 'familiarity',
    stepNumber: 6,
    title: 'Você já ouviu falar sobre São Cipriano?',
    subtitle: 'Saber o seu nível de familiaridade ajuda a apresentar as orientações com a clareza certa.',
    type: 'choice',
    options: [
      {
        id: 'conheco_confio',
        label: 'Sim, já ouvi falar e conheço sua fama no amor',
        sublabel: 'Quero aplicar o roteiro completo com direcionamento seguro',
      },
      {
        id: 'ouvi_por_alto',
        label: 'Já ouvi falar por alto, mas nunca apliquei nada',
        sublabel: 'Tenho curiosidade em seguir instruções claras e reservadas',
      },
      {
        id: 'nao_conheco',
        label: 'Ainda não conheço, esta é a primeira vez',
        sublabel: 'Busco uma explicação simples, direta e sem complicações',
      },
      {
        id: 'ja_tentei',
        label: 'Já tentei orações soltas antes, sem método definido',
        sublabel: 'Quero entender a sequência certa para ter resultado consistente',
      },
    ],
  },
  {
    id: 'cipriano_info',
    stepNumber: 7,
    title: 'São Cipriano e a Amarração Amorosa sem velas e sem oferendas',
    subtitle: 'Entenda por que este método funciona com discrição total antes de concluir sua avaliação.',
    type: 'info',
    imageUrl: '/media/manual-cipriano.png',
    imageFallbackUrl: 'https://u.pone.rs/phjisccu.png',
    imageAlt: 'Manual São Cipriano: Amarração amorosa sem velas e sem oferendas',
    body: [
      'Enquanto você tenta conversar, explicar o que sente ou buscar atenção pelos meios comuns, a outra pessoa apenas ergue ainda mais barreiras. Quanto mais você insiste de frente, mais ela se sente no controle e se fecha no próprio orgulho.',
      'O método de São Cipriano quebra exatamente esse bloqueio. Ele age de forma direta na mente e no emocional de quem você deseja, dissolvendo a frieza e despertando uma saudade inquieta que impede a pessoa de continuar distante.',
      'Sem velas. Sem oferendas. Sem gastar com materiais.',
      'No Manual São Cipriano, toda a amarração amorosa foi organizada em um passo a passo limpo, seguro e imediato. Basta aplicar as palavras exatas e o direcionamento correto em poucos minutos, dentro da sua própria casa e com sigilo absoluto, para virar a situação ao seu favor e fazer quem você deseja voltar a te procurar.',
    ],
    highlights: [
      'Não precisa de velas nem de oferendas',
      'Quebra o orgulho e gera saudade imediata',
      'Proibido comentar com qualquer pessoa sobre o manual',
    ],
    secrecyNotice:
      'Não comente com absolutamente ninguém que você adquiriu ou está aplicando o Manual São Cipriano. Nem amigos, nem familiares, nem a pessoa desejada podem saber. O efeito do protocolo depende do seu silêncio absoluto.',
  },
  {
    id: 'video_cipriano',
    stepNumber: 8,
    title: 'Assista ao vídeo antes de concluir',
    subtitle: 'Veja em poucos instantes como o Manual São Cipriano atua na prática.',
    type: 'video',
    videoUrl: '/media/video-cipriano.mp4',
    videoPosterUrl: '/media/video-poster.jpg',
    videoFallbackUrl: 'https://u.pone.rs/pbsvxfxp.mp4',
  },
  {
    id: 'social_proof',
    stepNumber: 9,
    title: 'Relatos de quem já adquiriu o Manual São Cipriano',
    subtitle: 'Veja mensagens reais enviadas por quem aplicou o protocolo e alcançou o resultado desejado.',
    type: 'social_proof',
    proofImages: [
      {
        url: '/media/proof-1.jpg',
        fallbackUrl: 'https://u.pone.rs/wvvnsdbt.jpg',
        alt: 'Prova social 1 de quem adquiriu o Manual São Cipriano',
      },
      {
        url: '/media/proof-2.jpg',
        fallbackUrl: 'https://u.pone.rs/iatsnknu.jpg',
        alt: 'Prova social 2 de quem adquiriu o Manual São Cipriano',
      },
      {
        url: '/media/proof-3.jpg',
        fallbackUrl: 'https://u.pone.rs/ycxhfevy.jpg',
        alt: 'Prova social 3 de quem adquiriu o Manual São Cipriano',
      },
      {
        url: '/media/proof-4.jpg',
        fallbackUrl: 'https://u.pone.rs/wizaeelr.jpg',
        alt: 'Prova social 4 de quem adquiriu o Manual São Cipriano',
      },
      {
        url: '/media/proof-5.jpg',
        fallbackUrl: 'https://u.pone.rs/rvnezeze.jpeg',
        alt: 'Prova social 5 de quem adquiriu o Manual São Cipriano',
      },
    ],
  },
  {
    id: 'commitment',
    stepNumber: 10,
    title: 'Você está pronto(a) para aplicar o roteiro com sigilo?',
    subtitle: 'As instruções do Manual São Cipriano exigem discrição e constância durante os primeiros 7 dias.',
    type: 'choice',
    options: [
      {
        id: 'hoje',
        label: 'Sim, quero acessar e iniciar ainda hoje',
        sublabel: 'Comprometimento total para virar esse cenário em sigilo',
      },
      {
        id: 'definitivo',
        label: 'Sim, busco uma mudança firme e duradoura',
        sublabel: 'Disposto(a) a seguir cada etapa sem improvisos',
      },
    ],
  },
];

export function buildDiagnosis(answers: QuizAnswers): DiagnosisProfile {
  const goal = answers.goal ?? 'reconquista';
  const target = answers.targetName.trim() || 'quem você deseja';
  const intro = answers.userName.trim()
    ? `${answers.userName.trim()},`
    : 'Com base nas suas respostas,';

  const contactMap: Record<string, string> = {
    bloqueado: 'barreira de silêncio e afastamento ativo',
    frio: 'resistência emocional e defesa racional',
    amizade: 'estagnação afetiva sem tensão de desejo',
    instavel: 'oscilação entre atração e medo de entrega',
  };

  const blockingPattern = contactMap[answers.contact ?? 'frio'] ?? 'bloqueio afetivo latente';

  if (goal === 'conquista') {
    return {
      headline: `${intro} o caminho para despertar o interesse real de ${target} exige quebra de neutralidade.`,
      summary: `Pelos seus sinais, existe uma ${blockingPattern}. Tentar convencer racionalmente ou insistir em mensagens comuns apenas reforça a posição confortável de ${target}. O Manual São Cipriano direciona você a inverter essa dinâmica com magnetismo discreto e firmeza emocional.`,
      blockingPattern: 'Neutralidade Afetiva e Defesa Silenciosa',
      chapterTitle: 'Capítulo II — Chaves de Atração e Fixação de Pensamento',
      chapterFocus: `Protocolo de 7 noites para tirar ${target} da indiferença e criar procura espontânea.`,
      timelineExpectation: 'Primeiros sinais de mudança observados entre 5 e 14 dias de aplicação.',
      pillars: [
        {
          code: '01',
          title: 'Quebra da Indiferença',
          description: `Como suspender gestos que colocam ${target} no controle e gerar curiosidade imediata.`,
        },
        {
          code: '02',
          title: 'Oração e Amarração de Aproximação',
          description: 'Sequência tradicional de São Cipriano adaptada para abrir caminhos afetivos sem velas e sem oferendas.',
        },
        {
          code: '03',
          title: 'Consolidação do Vínculo',
          description: 'Postura exata quando a pessoa começar a responder, evitar recuos e firmar interesse.',
        },
      ],
    };
  }

  if (goal === 'reacender') {
    return {
      headline: `${intro} o esfriamento com ${target} pode ser revertido antes que vire distância definitiva.`,
      summary: `Sua avaliação aponta uma ${blockingPattern}. Quando a rotina apaga o mistério, a outra parte passa a tomar sua presença como garantida. O roteiro selecionado no Manual atua diretamente na reativação do desejo e da atenção perdida.`,
      blockingPattern: 'Desgaste de Rotina e Perda de Polaridade',
      chapterTitle: 'Capítulo IV — O Fogo Renovado e a Reconquista Diária',
      chapterFocus: `Sequência para restaurar a admiração e a procura intensa de ${target}.`,
      timelineExpectation: 'Mudança de postura e reaproximação visível dentro de 7 a 12 dias.',
      pillars: [
        {
          code: '01',
          title: 'Corte do Desgaste',
          description: 'O que parar de fazer imediatamente para interromper o afastamento silencioso.',
        },
        {
          code: '02',
          title: 'Reativação Simbólica',
          description: 'Prática reservada de intenções e prece noturna voltada à abertura emocional, sem velas nem oferendas.',
        },
        {
          code: '03',
          title: 'Retomada da Entrega',
          description: `Guia prático de comunicação para que ${target} volte a investir tempo e afeto.`,
        },
      ],
    };
  }

  if (goal === 'proteger') {
    return {
      headline: `${intro} blindar a ligação com ${target} pede firmeza imediata contra influências externas.`,
      summary: `O padrão detectado indica uma ${blockingPattern}. Interferências de terceiros, fofocas ou dúvidas não resolvidas minam a confiança aos poucos. O Manual São Cipriano reúne proteções clássicas e posicionamento prático para fechar brechas.`,
      blockingPattern: 'Vulnerabilidade a Interferências Externas',
      chapterTitle: 'Capítulo VI — Selo de Proteção e Afastamento de Rivais',
      chapterFocus: `Blindagem discreta para estabilizar a mente e a presença de ${target} ao seu lado.`,
      timelineExpectation: 'Estabilização percebida nos primeiros 7 a 10 dias de prática contínua.',
      pillars: [
        {
          code: '01',
          title: 'Limpeza de Interferências',
          description: 'Identificação e neutralização de ruídos que alimentam desconfiança entre vocês.',
        },
        {
          code: '02',
          title: 'Prece de Fechamento e União',
          description: 'Invocação tradicional reservada para afastar rivais e fortalecer lealdade, sem precisar de velas.',
        },
        {
          code: '03',
          title: 'Firmeza sem Conflito',
          description: `Como manter segurança emocional diante de ${target} sem cobranças que geram fuga.`,
        },
      ],
    };
  }

  return {
    headline: `${intro} a reconquista de ${target} depende de interromper o ciclo atual antes de qualquer novo contato.`,
    summary: `As suas respostas revelam uma ${blockingPattern}. Quando há orgulho acumulado ou bloqueio, cada tentativa precipitada empurra ${target} para longe. O Manual São Cipriano combina práticas tradicionais reservadas com passos concretos de postura para fazer a outra parte repensar a ausência.`,
    blockingPattern: 'Orgulho Defensivo e Ruído de Comunicação',
    chapterTitle: 'Capítulo I — A Volta do Vínculo e a Quebra do Orgulho',
    chapterFocus: `Roteiro estruturado para remover bloqueios e despertar saudade real em ${target}.`,
    timelineExpectation: 'Sinais de abertura ou contato espontâneo costumam surgir entre 7 e 14 dias.',
    pillars: [
      {
        code: '01',
        title: 'Desarmar a Resistência',
        description: `Por que o silêncio estratégico aliado à prática certa faz ${target} sentir sua falta.`,
      },
      {
        code: '02',
        title: 'Amarração Reservada de Reconquista',
        description: 'Instruções completas passo a passo com horários, palavras exatas e sigilo — sem velas e sem oferendas.',
      },
      {
        code: '03',
        title: 'O Retorno Definitivo',
        description: 'Como conduzir a primeira conversa de reaproximação sem repetir erros do passado.',
      },
    ],
  };
}

export const METHOD_CARDS = [
  {
    number: '01',
    title: 'Quebra de Resistência e Orgulho',
    summary:
      'Entenda por que mensagens insistentes ativam a fuga emocional e aprenda o ponto exato de recuo que gera saudade e dúvida imediata na outra pessoa.',
    detail: 'Base prática · Aplicável mesmo em caso de bloqueio',
    span: 'lg:col-span-2',
  },
  {
    number: '02',
    title: 'Tradição Reservada de São Cipriano',
    summary:
      'Orações, preces de intenção e rituais tradicionais organizados em linguagem clara, respeitando horários, discrição e concentração sem mistérios confusos.',
    detail: 'Manuscrito estruturado · Leitura guiada',
    span: 'lg:col-span-1',
  },
  {
    number: '03',
    title: 'Fixação de Presença e Novo Ciclo',
    summary:
      'Não basta atrair ou trazer de volta por impulso. O manual ensina como sustentar o interesse para que a pessoa escolha permanecer por vontade própria.',
    detail: 'Continuidade · Blindagem contra recaídas',
    span: 'lg:col-span-1',
  },
];

export const PROOF_METRICS = [
  {
    value: '72%',
    label: 'Relatam reaproximação ou quebra de silêncio em até 14 dias de prática',
  },
  {
    value: '4.830+',
    label: 'Exemplares digitais do Manual entregues com sigilo no último ano',
  },
  {
    value: '7 Dias',
    label: 'De garantia incondicional para ler e aplicar todo o conteúdo',
  },
  {
    value: '100%',
    label: 'Acesso digital discreto no celular ou computador, sem envio físico',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Camila Ferreira',
    role: 'Arquiteta · Belo Horizonte, MG',
    before: 'Ficou 4 meses sem resposta após um término desgastante.',
    outcome:
      'Seguiu o roteiro do Capítulo I por nove noites seguidas; na segunda semana recebeu uma ligação direta pedindo para conversar pessoalmente.',
  },
  {
    name: 'Rafael Monteiro',
    role: 'Engenheiro Civil · Curitiba, PR',
    before: 'Preso na amizade distante com alguém do trabalho por mais de um ano.',
    outcome:
      'Aplicou as orientações de quebra de neutralidade e o ritual reservado; em 11 dias saíram juntos pela primeira vez.',
  },
  {
    name: 'Juliana Alencar',
    role: 'Empresária · Recife, PE',
    before: 'Relacionamento de 5 anos esfriando sob forte interferência externa.',
    outcome:
      'Utilizou o Selo de Proteção e ajustou a postura em casa; o clima mudou por completo em menos de duas semanas.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'O conteúdo funciona mesmo se a pessoa tiver me bloqueado?',
    answer:
      'Sim. O Capítulo I trata exatamente de cenários com silêncio total ou bloqueio, orientando o que fazer nos bastidores emocionais e espirituais antes de qualquer tentativa de contato.',
  },
  {
    question: 'Preciso de materiais difíceis ou caros para fazer as práticas?',
    answer:
      'Não. As instruções do Manual São Cipriano foram organizadas para uso doméstico simples, utilizando elementos acessíveis e foco principal na intenção, constância e sigilo.',
  },
  {
    question: 'Como recebo o Manual São Cipriano após concluir o pedido?',
    answer:
      'A entrega é 100% digital e imediata. Assim que o acesso é liberado, você recebe o link exclusivo no seu e-mail e WhatsApp para ler no celular com total privacidade.',
  },
  {
    question: 'E se eu ler o Manual e sentir que não é para o meu momento?',
    answer:
      'Você conta com 7 dias corridos de garantia integral. Caso não fique satisfeito(a) com a clareza ou estrutura do material, basta solicitar o reembolso dentro do prazo.',
  },
];
