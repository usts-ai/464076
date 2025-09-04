export const performanceData = [
  { name: 'Jan', closers: 12, setters: 8 },
  { name: 'Fév', closers: 19, setters: 14 },
  { name: 'Mar', closers: 15, setters: 12 },
  { name: 'Avr', closers: 25, setters: 18 },
  { name: 'Mai', closers: 22, setters: 19 },
  { name: 'Juin', closers: 30, setters: 23 },
  { name: 'Juil', closers: 28, setters: 25 },
];

export const conversionData = [
  { name: 'Lun', closers: 67, setters: 45 },
  { name: 'Mar', closers: 78, setters: 52 },
  { name: 'Mer', closers: 63, setters: 47 },
  { name: 'Jeu', closers: 82, setters: 58 },
  { name: 'Ven', closers: 93, setters: 71 },
  { name: 'Sam', closers: 43, setters: 32 },
  { name: 'Dim', closers: 38, setters: 24 },
];

export const recentProspects = [
  {
    id: '1',
    name: 'Sophie Martin',
    email: 'sophie.martin@example.com',
    phone: '06 12 34 56 78',
    status: 'converted',
    date: '04/09/2025'
  },
  {
    id: '2',
    name: 'Thomas Petit',
    email: 'thomas.petit@example.com',
    phone: '06 23 45 67 89',
    status: 'pending',
    date: '03/09/2025'
  },
  {
    id: '3',
    name: 'Emma Dubois',
    email: 'emma.dubois@example.com',
    phone: '06 34 56 78 90',
    status: 'contacted',
    date: '02/09/2025'
  },
  {
    id: '4',
    name: 'Lucas Bernard',
    email: 'lucas.bernard@example.com',
    phone: '06 45 67 89 01',
    status: 'pending',
    date: '01/09/2025'
  },
  {
    id: '5',
    name: 'Léa Moreau',
    email: 'lea.moreau@example.com',
    phone: '06 56 78 90 12',
    status: 'converted',
    date: '31/08/2025'
  }
] as const;

export const recentCalls = [
  {
    id: '1',
    client: 'Mathieu Leroy',
    type: 'video',
    duration: '32 min',
    date: '04/09/2025 à 14:30',
    agent: 'Marie Dupont',
    status: 'completed'
  },
  {
    id: '2',
    client: 'Laura Fontaine',
    type: 'audio',
    duration: '18 min',
    date: '04/09/2025 à 11:15',
    agent: 'Alexandre Rousseau',
    status: 'completed'
  },
  {
    id: '3',
    client: 'Nicolas Girard',
    type: 'video',
    duration: '-- min',
    date: '04/09/2025 à 09:00',
    agent: 'Céline Lambert',
    status: 'missed'
  },
  {
    id: '4',
    client: 'Camille Roux',
    type: 'audio',
    duration: '-- min',
    date: '05/09/2025 à 15:00',
    agent: 'Thomas Dubois',
    status: 'scheduled'
  }
] as const;

export const teamPerformance = [
  {
    id: '1',
    name: 'Marie Dupont',
    role: 'Closer',
    calls: 37,
    conversion: 68,
    revenue: '42 500 €',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: '2',
    name: 'Alexandre Rousseau',
    role: 'Closer',
    calls: 42,
    conversion: 71,
    revenue: '48 900 €',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: '3',
    name: 'Céline Lambert',
    role: 'Setter',
    calls: 53,
    conversion: 62,
    revenue: '0 €',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: '4',
    name: 'Thomas Dubois',
    role: 'Setter',
    calls: 48,
    conversion: 58,
    revenue: '0 €',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
];
