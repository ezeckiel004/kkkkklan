export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: string;
  category: string;
  thumbnail: string;
  price: number;
  rating: number;
  enrolled: number;
  isOfflineAvailable?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
}

export interface Progress {
  courseId: string;
  progress: number;
  lastAccessed: string;
  totalTime: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export interface Instructor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  avatar: string;
  availability: TimeSlot[];
}

export interface TimeSlot {
  date: string;
  time: string;
  available: boolean;
  price: number;
}

export interface TeacherStats {
  totalRevenue: number;
  monthlyRevenue: number;
  totalStudents: number;
  activeCourses: number;
  averageRating: number;
  completionRate: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
  students: number;
}

export interface CourseCreation {
  title: string;
  description: string;
  category: string;
  level: string;
  price: number;
  isFree: boolean;
  chapters: Chapter[];
  status: 'draft' | 'pending' | 'published' | 'rejected';
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  videoFile?: File;
  pdfFile?: File;
  exercises: Exercise[];
  duration: number;
}

export interface Exercise {
  id: string;
  type: 'mcq' | 'essay' | 'code';
  question: string;
  options?: string[];
  correctAnswer?: number | string;
  points: number;
}

export interface StudentSubmission {
  id: string;
  studentName: string;
  studentAvatar: string;
  exerciseTitle: string;
  submittedAt: string;
  status: 'pending' | 'graded';
  score?: number;
  maxScore: number;
  answers: any[];
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  attachments?: Attachment[];
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
}

export interface VirtualClassSession {
  id: string;
  studentName: string;
  studentAvatar: string;
  startTime: string;
  duration: number;
  subject: string;
  isActive: boolean;
}