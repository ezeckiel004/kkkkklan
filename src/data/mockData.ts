import { Course, Badge, Instructor } from '../types';

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Histoire du Mali',
    description: 'Découvrez l\'histoire riche et fascinante du Mali, de l\'Empire mandingue à nos jours.',
    instructor: 'Dr. Aminata Traoré',
    duration: '2h 30min',
    level: 'Débutant',
    category: 'Histoire',
    thumbnail: 'https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg?auto=compress&cs=tinysrgb&w=400',
    price: 15000,
    rating: 4.8,
    enrolled: 234,
    isOfflineAvailable: true
  },
  {
    id: '2',
    title: 'Mathématiques Niveau BAC',
    description: 'Préparation complète aux examens de mathématiques du baccalauréat.',
    instructor: 'Prof. Mamadou Keita',
    duration: '4h 15min',
    level: 'Avancé',
    category: 'Mathématiques',
    thumbnail: 'https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=400',
    price: 25000,
    rating: 4.9,
    enrolled: 189,
    isOfflineAvailable: false
  },
  {
    id: '3',
    title: 'Français - Communication',
    description: 'Améliorez vos compétences en français oral et écrit.',
    instructor: 'Mme. Fatoumata Diallo',
    duration: '3h 45min',
    level: 'Intermédiaire',
    category: 'Langues',
    thumbnail: 'https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg?auto=compress&cs=tinysrgb&w=400',
    price: 18000,
    rating: 4.7,
    enrolled: 156,
    isOfflineAvailable: true
  },
  {
    id: '4',
    title: 'Sciences Physiques',
    description: 'Cours complet de physique-chimie pour le secondaire.',
    instructor: 'Dr. Ibrahim Coulibaly',
    duration: '5h 20min',
    level: 'Intermédiaire',
    category: 'Sciences',
    thumbnail: 'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=400',
    price: 22000,
    rating: 4.6,
    enrolled: 98,
    isOfflineAvailable: true
  }
];

export const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'Premier Cours',
    description: 'Terminé votre premier cours',
    icon: '🎓',
    earned: true,
    earnedDate: '2025-01-15'
  },
  {
    id: '2',
    name: 'Étudiant Assidu',
    description: '7 jours consécutifs d\'apprentissage',
    icon: '🔥',
    earned: true,
    earnedDate: '2025-01-22'
  },
  {
    id: '3',
    name: 'Mathématicien',
    description: 'Réussi 10 quiz de mathématiques',
    icon: '📊',
    earned: false
  },
  {
    id: '4',
    name: 'Historien',
    description: 'Complété tous les cours d\'histoire',
    icon: '📚',
    earned: false
  }
];

export const mockInstructors: Instructor[] = [
  {
    id: '1',
    name: 'Dr. Aminata Traoré',
    specialty: 'Histoire et Culture',
    rating: 4.9,
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    availability: [
      { date: '2025-01-20', time: '09:00', available: true, price: 8000 },
      { date: '2025-01-20', time: '14:00', available: true, price: 8000 },
      { date: '2025-01-21', time: '10:00', available: false, price: 8000 },
      { date: '2025-01-21', time: '16:00', available: true, price: 8000 }
    ]
  },
  {
    id: '2',
    name: 'Prof. Mamadou Keita',
    specialty: 'Mathématiques',
    rating: 4.8,
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
    availability: [
      { date: '2025-01-20', time: '11:00', available: true, price: 10000 },
      { date: '2025-01-20', time: '15:00', available: true, price: 10000 },
      { date: '2025-01-22', time: '09:00', available: true, price: 10000 }
    ]
  }
];

export const mockTeacherStats = {
  totalRevenue: 2450000,
  monthlyRevenue: 450000,
  totalStudents: 156,
  activeCourses: 8,
  averageRating: 4.8,
  completionRate: 87
};

export const mockRevenueData = [
  { month: 'Jan', revenue: 320000, students: 45 },
  { month: 'Fév', revenue: 380000, students: 52 },
  { month: 'Mar', revenue: 420000, students: 61 },
  { month: 'Avr', revenue: 450000, students: 68 },
  { month: 'Mai', revenue: 480000, students: 72 },
  { month: 'Jun', revenue: 520000, students: 78 }
];

export const mockSubmissions = [
  {
    id: '1',
    studentName: 'Aminata Diallo',
    studentAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
    exerciseTitle: 'Quiz Histoire du Mali',
    submittedAt: '2025-01-15T10:30:00Z',
    status: 'pending' as const,
    maxScore: 20,
    answers: ['A', 'B', 'C', 'A']
  },
  {
    id: '2',
    studentName: 'Ibrahim Keita',
    studentAvatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100',
    exerciseTitle: 'Exercice Mathématiques',
    submittedAt: '2025-01-14T15:45:00Z',
    status: 'graded' as const,
    score: 16,
    maxScore: 20,
    answers: ['15', '42', '7.5', '120']
  }
];

export const mockConversations = [
  {
    id: '1',
    participantId: 'student1',
    participantName: 'Aminata Diallo',
    participantAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
    lastMessage: 'Merci pour le cours d\'aujourd\'hui !',
    lastMessageTime: '14:30',
    unreadCount: 2,
    isOnline: true
  },
  {
    id: '2',
    participantId: 'student2',
    participantName: 'Ibrahim Keita',
    participantAvatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100',
    lastMessage: 'Pouvez-vous m\'expliquer l\'exercice 3 ?',
    lastMessageTime: '12:15',
    unreadCount: 0,
    isOnline: false
  }
];

export const mockMessages = [
  {
    id: '1',
    senderId: 'student1',
    senderName: 'Aminata Diallo',
    senderAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
    content: 'Bonjour professeur, j\'ai une question sur le chapitre 3',
    timestamp: '2025-01-15T14:25:00Z',
    isRead: true,
    attachments: []
  },
  {
    id: '2',
    senderId: 'teacher1',
    senderName: 'Dr. Aminata Traoré',
    senderAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
    content: 'Bonjour Aminata, je vous écoute. Quelle est votre question ?',
    timestamp: '2025-01-15T14:27:00Z',
    isRead: true,
    attachments: []
  },
  {
    id: '3',
    senderId: 'student1',
    senderName: 'Aminata Diallo',
    senderAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
    content: 'Merci pour le cours d\'aujourd\'hui !',
    timestamp: '2025-01-15T14:30:00Z',
    isRead: false,
    attachments: []
  }
];