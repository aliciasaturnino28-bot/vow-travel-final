export interface DestinationOption {
  id: string;
  name: string;
  region: string;
  tagline: string;
  typicalOrigin: string;
  venueSample: string;
  lodgingSample: string;
  baseCelebrationCost: number;
  perGuestLodgingCost: number;
  perGuestExperienceCost: number;
  traditionalMarkupFactor: number;
  heroImage: string;
  itinerary: {
    friday: ItineraryBlock[];
    saturday: ItineraryBlock[];
    sunday: ItineraryBlock[];
  };
  optionalExperiences: OptionalActivity[];
}

export interface ItineraryBlock {
  time: string;
  title: string;
  location: string;
  description: string;
  category: 'Hospedagem' | 'Celebração' | 'Experiência';
}

export interface OptionalActivity {
  id: string;
  day: 'friday' | 'saturday' | 'sunday';
  time: string;
  title: string;
  location: string;
  description: string;
  addedCostPerGuest: number;
}

export interface GuestTier {
  id: string;
  count: number;
  label: string;
  shortDesc: string;
}

export interface ExperienceTier {
  id: 'essencial' | 'imersivo' | 'signature';
  name: string;
  days: number;
  multiplier: number;
  summary: string;
  includedItems: string[];
}

export const IMAGES = {
  heroCeremony: '/src/assets/images/vow_hero_ceremony_1795702218577.jpg',
  celebracao: '/src/assets/images/vow_pillar_celebracao_1795702218579.jpg',
  hospedagem: '/src/assets/images/vow_pillar_hospedagem_1795702219938.jpg',
  experiencia: '/src/assets/images/vow_pillar_experiencia_1795702219815.jpg',
  camposGarden: '/src/assets/images/vow_campos_garden_1795702220717.jpg',
};

export const DESTINATIONS: DestinationOption[] = [
  {
    id: 'campos',
    name: 'Campos do Jordão',
    region: 'Serra da Mantiqueira, SP',
    tagline: 'Arquitetura alpina, jardins de araucárias e gastronomia acolhedora na serra.',
    typicalOrigin: 'Casais de São Paulo e Campinas',
    venueSample: 'Vila das Araucárias & Capela do Lago',
    lodgingSample: 'Pousada Boutique Serra Alta (bloqueio exclusivo)',
    baseCelebrationCost: 26500,
    perGuestLodgingCost: 1180,
    perGuestExperienceCost: 420,
    traditionalMarkupFactor: 1.28,
    heroImage: IMAGES.camposGarden,
    itinerary: {
      friday: [
        {
          time: '15:00',
          title: 'Chegada dos convidados e check-in',
          location: 'Pousada Serra Alta · Vila Capivari',
          description: 'Recepção com boas-vindas personalizadas no quarto e mapa impresso do fim de semana.',
          category: 'Hospedagem',
        },
        {
          time: '19:30',
          title: 'Boas-vindas junto à lareira',
          location: 'Salão de Inverno da Pousada',
          description: 'Queijos artesanais da Mantiqueira, vinhos tintos e reencontro intimista antes do grande dia.',
          category: 'Experiência',
        },
      ],
      saturday: [
        {
          time: '10:30',
          title: 'Manhã livre nos jardins de lavanda',
          location: 'Parque Amantikir e arredores',
          description: 'Tempo calmo para os convidados aproveitarem a serra enquanto os noivos se preparam.',
          category: 'Experiência',
        },
        {
          time: '16:30',
          title: 'Cerimônia ao entardecer no jardim',
          location: 'Vila das Araucárias',
          description: 'Votos ao ar livre diante do lago e das montanhas, com fotógrafo e cerimonialista locais.',
          category: 'Celebração',
        },
        {
          time: '19:00',
          title: 'Recepção e jantar à luz de velas',
          location: 'Mesa Imperial do Lago',
          description: 'Menu sazonal da serra em mesa única comunitária para celebração próxima e sem protocolos rígidos.',
          category: 'Celebração',
        },
      ],
      sunday: [
        {
          time: '10:00',
          title: 'Café da manhã estendido na varanda',
          location: 'Pousada Serra Alta',
          description: 'Pães de fermentação natural, frutas vermelhas da região e despedida sem pressa.',
          category: 'Hospedagem',
        },
        {
          time: '12:30',
          title: 'Passeio turístico e experiência gastronômica',
          location: 'Rota dos Olivais & Vinícola Local',
          description: 'Almoço de encerramento com degustação de azeites e trutas frescas da Mantiqueira.',
          category: 'Experiência',
        },
      ],
    },
    optionalExperiences: [
      {
        id: 'horto-campos',
        day: 'saturday',
        time: '09:30',
        title: 'Caminhada guiada entre pinheiros no Horto',
        location: 'Parque Estadual Campos do Jordão',
        description: 'Trilha leve com guia botânico local e piquenique matinal.',
        addedCostPerGuest: 140,
      },
      {
        id: 'transfer-campos',
        day: 'friday',
        time: '12:00',
        title: 'Transfer privativo saindo de São Paulo',
        location: 'Saída Jardins / Aeroporto GRU',
        description: 'Vans executivas confortáveis para todos os convidados chegarem juntos.',
        addedCostPerGuest: 260,
      },
    ],
  },
  {
    id: 'ilhabela',
    name: 'Ilhabela',
    region: 'Litoral Norte, SP',
    tagline: 'Enseadas reservadas, brisa marinha e cerimônias descalças ao pôr do sol.',
    typicalOrigin: 'Casais do Sudeste em busca de mar e mata atlântica',
    venueSample: 'Deck Mirante da Feiticeira',
    lodgingSample: 'Vila Marítima Boutique Hotel',
    baseCelebrationCost: 31000,
    perGuestLodgingCost: 1350,
    perGuestExperienceCost: 490,
    traditionalMarkupFactor: 1.31,
    heroImage: IMAGES.experiencia,
    itinerary: {
      friday: [
        {
          time: '14:30',
          title: 'Travessia e check-in frente ao mar',
          location: 'Vila Marítima · Praia do Curral',
          description: 'Acomodação dos convidados em suítes com varanda para o canal.',
          category: 'Hospedagem',
        },
        {
          time: '18:00',
          title: 'Brinde de pôr do sol no deck',
          location: 'Pier Privativo da Vila',
          description: 'Espumante gelado, música acústica e recepção descontraída à beira-mar.',
          category: 'Experiência',
        },
      ],
      saturday: [
        {
          time: '16:00',
          title: 'Cerimônia no mirante sobre o mar',
          location: 'Deck Mirante da Feiticeira',
          description: 'Altar orgânico em madeira e flores tropicais com vista panorâmica para o oceano.',
          category: 'Celebração',
        },
        {
          time: '18:30',
          title: 'Jantar caiçara contemporâneo',
          location: 'Pavilhão de Vidro à Beira-Mar',
          description: 'Frutos do mar frescos, iluminação âmbar e pista aberta sob as estrelas.',
          category: 'Celebração',
        },
      ],
      sunday: [
        {
          time: '10:30',
          title: 'Passeio de escuna pela costa sul',
          location: 'Baía de Castelhanos / Bonete',
          description: 'Roteiro náutico exclusivo para o grupo celebrar o dia seguinte em águas calmas.',
          category: 'Experiência',
        },
      ],
    },
    optionalExperiences: [
      {
        id: 'vela-ilhabela',
        day: 'saturday',
        time: '10:00',
        title: 'Passeio matinal de veleiro no canal',
        location: 'Saco da Capela',
        description: 'Navegação relaxante de 2 horas para os convidados antes da produção.',
        addedCostPerGuest: 220,
      },
      {
        id: 'balsa-ilhabela',
        day: 'friday',
        time: '11:30',
        title: 'Ferry express + traslado local',
        location: 'São Sebastião -> Ilhabela',
        description: 'Agendamento prioritário de travessia e recepção no píer.',
        addedCostPerGuest: 190,
      },
    ],
  },
  {
    id: 'bento',
    name: 'Vale dos Vinhedos',
    region: 'Bento Gonçalves, RS',
    tagline: 'Colinas toscanas brasileiras, parreirais históricos e alta enogastronomia.',
    typicalOrigin: 'Casais de São Paulo, Porto Alegre e Curitiba',
    venueSample: 'Casarão de Pedra Santa Helena',
    lodgingSample: 'Hotel Villa dos Parreirais',
    baseCelebrationCost: 28900,
    perGuestLodgingCost: 1220,
    perGuestExperienceCost: 510,
    traditionalMarkupFactor: 1.29,
    heroImage: IMAGES.heroCeremony,
    itinerary: {
      friday: [
        {
          time: '16:00',
          title: 'Chegada entre os vinhedos',
          location: 'Hotel Villa dos Parreirais',
          description: 'Hospedagem cercada por parreirais e kit de boas-vindas com rótulo da safra.',
          category: 'Hospedagem',
        },
        {
          time: '20:00',
          title: 'Jantar italiano em cantina histórica',
          location: 'Cantina Familiar da Linha Leopoldina',
          description: 'Massas artesanais e vinhos premiados para integrar famílias e amigos.',
          category: 'Experiência',
        },
      ],
      saturday: [
        {
          time: '16:30',
          title: 'Cerimônia entre as videiras',
          location: 'Casarão de Pedra Santa Helena',
          description: 'Caminho de pedra iluminado e altar diante do vale ao cair da tarde.',
          category: 'Celebração',
        },
        {
          time: '19:30',
          title: 'Banquete harmonizado na cave',
          location: 'Cave Subterrânea de Barricas',
          description: 'Jantar em cinco tempos harmonizado por sommelier local.',
          category: 'Celebração',
        },
      ],
      sunday: [
        {
          time: '11:00',
          title: 'Degustação privada e piquenique no vale',
          location: 'Vinícola Boutique Parceira',
          description: 'Roteiro enogastronômico exclusivo para fechar a viagem com leveza.',
          category: 'Experiência',
        },
      ],
    },
    optionalExperiences: [
      {
        id: 'maria-fumaca',
        day: 'saturday',
        time: '09:30',
        title: 'Roteiro cultural pelo Caminhos de Pedra',
        location: 'Distrito de São Pedro',
        description: 'Visita guiada a casas de pedra centenárias, queijaria e ervateira.',
        addedCostPerGuest: 165,
      },
      {
        id: 'transfer-poa',
        day: 'friday',
        time: '13:00',
        title: 'Transfer Serra Gaúcha (POA / CXJ)',
        location: 'Aeroporto Salgado Filho -> Vale',
        description: 'Recepção no aeroporto e trajeto panorâmico até as pousadas.',
        addedCostPerGuest: 240,
      },
    ],
  },
  {
    id: 'tiradentes',
    name: 'Tiradentes',
    region: 'Serra de São José, MG',
    tagline: 'Ruas de pedra, fazendas centenárias e hospitalidade mineira inesquecível.',
    typicalOrigin: 'Casais de Belo Horizonte, Rio de Janeiro e São Paulo',
    venueSample: 'Solar da Serra & Jardim de Pedra',
    lodgingSample: 'Pousada Solar do Largo',
    baseCelebrationCost: 24800,
    perGuestLodgingCost: 1040,
    perGuestExperienceCost: 390,
    traditionalMarkupFactor: 1.26,
    heroImage: IMAGES.celebracao,
    itinerary: {
      friday: [
        {
          time: '15:00',
          title: 'Recepção no centro histórico',
          location: 'Pousada Solar do Largo',
          description: 'Check-in com café coado na hora, pão de queijo artesanal e descanso no jardim.',
          category: 'Hospedagem',
        },
        {
          time: '19:30',
          title: 'Noite de viola e gastronomia mineira',
          location: 'Bistrô do Beco',
          description: 'Encontro informal para os convidados se conhecerem no primeiro dia.',
          category: 'Experiência',
        },
      ],
      saturday: [
        {
          time: '16:30',
          title: 'Votos aos pés da Serra de São José',
          location: 'Solar da Serra',
          description: 'Cerimônia íntima diante do paredão rochoso e jardins coloniais.',
          category: 'Celebração',
        },
        {
          time: '19:00',
          title: 'Recepção com cozinha afetiva contemporânea',
          location: 'Pátio das Lanternas',
          description: 'Pratos autorais mineiros, doces tradicionais em tachos de cobre e música ao vivo.',
          category: 'Celebração',
        },
      ],
      sunday: [
        {
          time: '10:30',
          title: 'Passeio guiado de história e ateliês',
          location: 'Centro Histórico de Tiradentes',
          description: 'Caminhada leve pelos ateliês de cerâmica e almoço em fazenda histórica.',
          category: 'Experiência',
        },
      ],
    },
    optionalExperiences: [
      {
        id: 'alambique-tiradentes',
        day: 'saturday',
        time: '10:30',
        title: 'Visita a alambique artesanal e queijaria',
        location: 'Bichinho, MG',
        description: 'Passeio curto pela vila criativa com degustação guiada.',
        addedCostPerGuest: 130,
      },
      {
        id: 'transfer-bh',
        day: 'friday',
        time: '11:30',
        title: 'Van privativa saindo de Belo Horizonte',
        location: 'BH / Confins -> Tiradentes',
        description: 'Transporte coordenado para convidados de fora do estado.',
        addedCostPerGuest: 210,
      },
    ],
  },
];

export const GUEST_TIERS: GuestTier[] = [
  { id: '12', count: 12, label: '12 convidados', shortDesc: 'Elopement & Família' },
  { id: '20', count: 20, label: '20 convidados', shortDesc: 'Mini Wedding Ideal' },
  { id: '35', count: 35, label: '35 convidados', shortDesc: 'Intimista Estendido' },
  { id: '50', count: 50, label: '50 convidados', shortDesc: 'Boutique Completo' },
];

export const EXPERIENCE_TIERS: ExperienceTier[] = [
  {
    id: 'essencial',
    name: 'Essencial',
    days: 2,
    multiplier: 0.88,
    summary: 'Cerimônia completa + 1 noite de hospedagem coordenada para os convidados.',
    includedItems: [
      'Espaço para cerimônia e recepção com mobiliário local',
      'Fotógrafo, decorador, cerimonialista e buffet da região',
      'Bloqueio de pousadas boutique para todos os convidados',
    ],
  },
  {
    id: 'imersivo',
    name: 'Imersivo (3 dias)',
    days: 3,
    multiplier: 1.0,
    summary: 'Fim de semana completo com jantar de boas-vindas, casamento e passeio de domingo.',
    includedItems: [
      'Tudo do plano Essencial com 2 diárias de hospedagem',
      'Encontro de boas-vindas na sexta + passeio turístico no domingo',
      'Roteiro digital Wedding Trip acessível no celular dos convidados',
    ],
  },
  {
    id: 'signature',
    name: 'Signature Exclusivo',
    days: 3,
    multiplier: 1.24,
    summary: 'Propriedade fechada para o grupo, conciergerie dedicada e gastronomia harmonizada.',
    includedItems: [
      'Fechamento exclusivo de pousada e espaço de cerimônia',
      'Transfer coordenado + curadoria enogastronômica em todas as refeições',
      'Concierge dedicado para logística dos convidados durante os 3 dias',
    ],
  },
];

export const PLATFORM_STEPS = [
  {
    step: '01',
    title: 'Escolher o destino turístico',
    detail: 'Curadoria de regiões com charme natural, acesso prático e infraestrutura acolhedora fora da cidade de origem.',
  },
  {
    step: '02',
    title: 'Visualizar espaços disponíveis',
    detail: 'Capelas, jardins, decks à beira-mar e casarões já validados para celebrações de 12 a 50 pessoas.',
  },
  {
    step: '03',
    title: 'Encontrar pacotes personalizados',
    detail: 'Combine número de convidados, estilo de hospedagem e duração da viagem com transparência de investimento.',
  },
  {
    step: '04',
    title: 'Contratar profissionais locais',
    detail: 'Fotógrafos, decoradores, cerimonialistas e buffets da própria região, reduzindo custos de deslocamento e fortalecendo a economia local.',
  },
  {
    step: '05',
    title: 'Hospedagem e transporte integrados',
    detail: 'Bloqueio coordenado em hotéis e pousadas parceiras com logística de traslado pensada para os convidados.',
  },
  {
    step: '06',
    title: 'Organizar passeios e experiências',
    detail: 'Roteiro Wedding Trip compartilhável que transforma o casamento em uma pequena viagem inesquecível.',
  },
];

export const STRATEGIC_CRITERIA = [
  {
    index: '01',
    criterion: 'Introdução',
    application: 'Crescimento das celebrações intimistas e oportunidades reais do turismo de eventos fora dos grandes centros.',
  },
  {
    index: '02',
    criterion: 'Empresa',
    application: 'Plataforma digital especializada em conectar casais a casamentos intimistas em destinos turísticos.',
  },
  {
    index: '03',
    criterion: 'Inovação',
    application: 'Ecossistema único integrado de celebração, hospedagem e experiências turísticas — superando agências convencionais.',
  },
  {
    index: '04',
    criterion: 'Público-alvo',
    application: 'Casais que desejam casamentos intimistas fora de sua cidade de residência, como um casal de São Paulo celebrando em Campos do Jordão.',
  },
  {
    index: '05',
    criterion: 'Canvas',
    application: 'Modelo sustentável baseado em comissões, pacotes integrados, parcerias regionais e serviços personalizados.',
  },
  {
    index: '06',
    criterion: 'Ecossistema',
    application: 'Rede verificada conectando hotéis, pousadas, espaços de cerimônia, fornecedores locais e destinos.',
  },
  {
    index: '07',
    criterion: 'Marketing',
    application: 'Divulgação orgânica e editorial de destinos por meio de histórias reais de casais e roteiros vividos.',
  },
  {
    index: '08',
    criterion: 'Modelo de Kano',
    application: 'Personalização de pacotes, facilidade de contratação sem fricção, segurança na curadoria e experiências exclusivas.',
  },
  {
    index: '09',
    criterion: 'Conclusão',
    application: 'Desenvolvimento do turismo regional e geração contínua de renda para fornecedores e anfitriões locais.',
  },
];
