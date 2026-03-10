
export interface Student {
  id: string;
  name: string;
  email: string;
  grade: string;
  avatar: string;
  attendance: number;
  gpa: number;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  teacher: string;
  room: string;
  color: string;
  whatsapp?: string;
}

export interface ScheduleItem {
  id: string;
  courseId: string;
  day: number; // 0-6 (Sun-Sat)
  startTime: string;
  endTime: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
  priority: 'low' | 'medium' | 'high';
}

export interface GradeRecord {
  subject: string;
  score: number;
  fullMark: number;
  date: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: 'Announcement' | 'Event' | 'Academic';
  date: string;
  image: string;
}

export interface SchoolMember {
  id: string;
  name: string;
  role: 'Student' | 'Teacher' | 'Staff' | 'Employee';
  department?: string;
  avatar: string;
}
