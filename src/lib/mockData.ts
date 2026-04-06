// Static mock data for development (no Supabase required)

export const mockProfile = {
  id: 'mock-user-1',
  display_name: 'Rafael Moreira',
  avatar_url: null,
  bio: 'Desenvolvedor freelancer apaixonado por tecnologia.',
  active_role: 'client' as const,
  roles_enabled: ['client', 'contractor'] as const,
  onboarding_completed: true,
  location: null,
  location_text: 'São Paulo, SP',
  completeness_score: 80,
  stripe_account_id: null,
  avg_rating_as_contractor: 4.8,
  avg_rating_as_client: null,
  response_time_minutes: null,
  total_reviews_as_contractor: 23,
  total_reviews_as_client: 0,
  is_online: true,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
};

export const mockSession = {
  access_token: 'mock-token',
  refresh_token: 'mock-refresh',
  user: {
    id: 'mock-user-1',
    email: 'rafael@workio.com',
    created_at: '2024-01-01T00:00:00Z',
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
} as any;

export type ServiceCategory =
  | 'Limpeza'
  | 'Pintura'
  | 'Elétrica'
  | 'Hidráulica'
  | 'Jardinagem'
  | 'Reformas'
  | 'Mudança'
  | 'TI & Tecnologia';

export type Contractor = {
  id: string;
  name: string;
  category: ServiceCategory;
  rating: number;
  reviewCount: number;
  location: string;
  priceFrom: number;
  description: string;
  available: boolean;
  jobsDone: number;
};

export type JobPost = {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  location: string;
  budget: number;
  postedBy: string;
  postedAt: string;
  bids: number;
};

export type Message = {
  id: string;
  text: string;
  sentByMe: boolean;
  timestamp: string;
};

export type Conversation = {
  id: string;
  participantName: string;
  contractorId?: string;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
  messages: Message[];
};

export const mockContractors: Contractor[] = [
  {
    id: 'c1',
    name: 'Carlos Souza',
    category: 'Limpeza',
    rating: 4.9,
    reviewCount: 87,
    location: 'Vila Madalena, SP',
    priceFrom: 120,
    description:
      'Especialista em limpeza residencial e comercial. Produtos profissionais inclusos.',
    available: true,
    jobsDone: 142,
  },
  {
    id: 'c2',
    name: 'Ana Lima',
    category: 'Pintura',
    rating: 4.8,
    reviewCount: 54,
    location: 'Pinheiros, SP',
    priceFrom: 200,
    description: 'Pintora com 10 anos de experiência em residências e escritórios.',
    available: true,
    jobsDone: 98,
  },
  {
    id: 'c3',
    name: 'João Ferreira',
    category: 'Elétrica',
    rating: 4.7,
    reviewCount: 112,
    location: 'Moema, SP',
    priceFrom: 150,
    description: 'Eletricista certificado. Instalações, manutenção e laudos elétricos.',
    available: false,
    jobsDone: 203,
  },
  {
    id: 'c4',
    name: 'Fernanda Costa',
    category: 'Jardinagem',
    rating: 5.0,
    reviewCount: 31,
    location: 'Brooklin, SP',
    priceFrom: 180,
    description: 'Paisagista e jardineira. Projetos de jardim, poda e manutenção mensal.',
    available: true,
    jobsDone: 47,
  },
  {
    id: 'c5',
    name: 'Marcos Oliveira',
    category: 'Hidráulica',
    rating: 4.6,
    reviewCount: 68,
    location: 'Tatuapé, SP',
    priceFrom: 130,
    description: 'Encanador com experiência em vazamentos, instalações e reformas.',
    available: true,
    jobsDone: 115,
  },
  {
    id: 'c6',
    name: 'Lucas Pereira',
    category: 'TI & Tecnologia',
    rating: 4.9,
    reviewCount: 42,
    location: 'Remoto / SP',
    priceFrom: 100,
    description: 'Suporte técnico, formatação, redes e configuração de computadores.',
    available: true,
    jobsDone: 78,
  },
];

export const mockJobPosts: JobPost[] = [
  {
    id: 'j1',
    title: 'Limpeza pós-obra em apartamento',
    category: 'Limpeza',
    description:
      'Preciso de limpeza completa em apartamento de 80m² após reforma. Incluindo vidros, pisos e banheiros.',
    location: 'Moema, SP',
    budget: 350,
    postedBy: 'Ricardo Alves',
    postedAt: '2h atrás',
    bids: 4,
  },
  {
    id: 'j2',
    title: 'Pintura de quarto e sala',
    category: 'Pintura',
    description:
      'Quarto de 15m² e sala de 25m². Paredes já preparadas. Cor à combinar. Preciso de orçamento.',
    location: 'Pinheiros, SP',
    budget: 800,
    postedBy: 'Juliana Martins',
    postedAt: '5h atrás',
    bids: 7,
  },
  {
    id: 'j3',
    title: 'Instalação de tomadas e troca de disjuntores',
    category: 'Elétrica',
    description:
      'Instalar 4 tomadas novas e trocar painel de disjuntores. Apartamento no 8º andar.',
    location: 'Vila Olimpia, SP',
    budget: 400,
    postedBy: 'Pedro Nunes',
    postedAt: '1 dia atrás',
    bids: 3,
  },
  {
    id: 'j4',
    title: 'Vazamento no banheiro',
    category: 'Hidráulica',
    description: 'Torneira com vazamento e descarga com problema. Preciso de atendimento urgente.',
    location: 'Tatuapé, SP',
    budget: 200,
    postedBy: 'Sandra Rocha',
    postedAt: '30min atrás',
    bids: 2,
  },
  {
    id: 'j5',
    title: 'Manutenção de jardim mensal',
    category: 'Jardinagem',
    description: 'Jardim de 60m² em casa. Preciso de podas, adubação e irrigação. Contrato mensal.',
    location: 'Brooklin, SP',
    budget: 250,
    postedBy: 'Mariana Dias',
    postedAt: '3 dias atrás',
    bids: 5,
  },
  {
    id: 'j6',
    title: 'Formatação e limpeza de notebook',
    category: 'TI & Tecnologia',
    description: 'Notebook lento, precisa de formatação e instalação do Windows 11. Tenho licença.',
    location: 'Remoto',
    budget: 150,
    postedBy: 'Felipe Gomes',
    postedAt: '1h atrás',
    bids: 6,
  },
];

export const mockConversations: Conversation[] = [
  {
    id: 'conv1',
    participantName: 'Carlos Souza',
    contractorId: 'c1',
    lastMessage: 'Posso fazer o serviço na sexta-feira às 9h, tudo bem?',
    lastMessageAt: '14:32',
    unread: 2,
    messages: [
      {
        id: 'm1',
        text: 'Olá! Vi seu perfil e gostei do trabalho.',
        sentByMe: true,
        timestamp: '14:20',
      },
      {
        id: 'm2',
        text: 'Oi! Obrigado pelo contato. Como posso ajudar?',
        sentByMe: false,
        timestamp: '14:22',
      },
      {
        id: 'm3',
        text: 'Preciso de limpeza geral no meu apartamento.',
        sentByMe: true,
        timestamp: '14:25',
      },
      {
        id: 'm4',
        text: 'Claro! Me passa o tamanho e a localização.',
        sentByMe: false,
        timestamp: '14:28',
      },
      {
        id: 'm5',
        text: 'Posso fazer o serviço na sexta-feira às 9h, tudo bem?',
        sentByMe: false,
        timestamp: '14:32',
      },
    ],
  },
  {
    id: 'conv2',
    participantName: 'Ana Lima',
    contractorId: 'c2',
    lastMessage: 'O orçamento inclui tinta e material.',
    lastMessageAt: '11:15',
    unread: 0,
    messages: [
      {
        id: 'm1',
        text: 'Boa tarde! Quero pintar sala e quarto.',
        sentByMe: true,
        timestamp: '10:50',
      },
      {
        id: 'm2',
        text: 'Olá! Com prazer. Qual o tamanho dos cômodos?',
        sentByMe: false,
        timestamp: '10:55',
      },
      { id: 'm3', text: 'Sala 25m² e quarto 15m².', sentByMe: true, timestamp: '11:00' },
      {
        id: 'm4',
        text: 'O orçamento inclui tinta e material.',
        sentByMe: false,
        timestamp: '11:15',
      },
    ],
  },
  {
    id: 'conv3',
    participantName: 'Marcos Oliveira',
    contractorId: 'c5',
    lastMessage: 'Obrigado pelo contato! Posso ir amanhã.',
    lastMessageAt: 'Ontem',
    unread: 0,
    messages: [
      {
        id: 'm1',
        text: 'Oi Marcos, tenho um vazamento na torneira.',
        sentByMe: true,
        timestamp: '09:00',
      },
      {
        id: 'm2',
        text: 'Obrigado pelo contato! Posso ir amanhã.',
        sentByMe: false,
        timestamp: '09:10',
      },
    ],
  },
  {
    id: 'conv4',
    participantName: 'Lucas Pereira',
    contractorId: 'c6',
    lastMessage: 'Serviço concluído! Qualquer dúvida estou à disposição.',
    lastMessageAt: 'Seg',
    unread: 0,
    messages: [
      { id: 'm1', text: 'Meu computador está muito lento.', sentByMe: true, timestamp: '08:00' },
      {
        id: 'm2',
        text: 'Posso fazer uma formatação completa.',
        sentByMe: false,
        timestamp: '08:15',
      },
      {
        id: 'm3',
        text: 'Serviço concluído! Qualquer dúvida estou à disposição.',
        sentByMe: false,
        timestamp: '15:30',
      },
    ],
  },
];

export const categoryIcons: Record<ServiceCategory, string> = {
  Limpeza: 'sparkles',
  Pintura: 'color-palette',
  Elétrica: 'flash',
  Hidráulica: 'water',
  Jardinagem: 'leaf',
  Reformas: 'hammer',
  Mudança: 'cube',
  'TI & Tecnologia': 'laptop',
};
