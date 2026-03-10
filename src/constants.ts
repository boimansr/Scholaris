import { Student, Course, ScheduleItem, Assignment, GradeRecord, NewsItem, SchoolMember } from './types';

// ... (MOCK_STUDENT, COURSES, SCHEDULE, ASSIGNMENTS, GRADE_HISTORY, NEWS remain)

export const ADMIN_WHATSAPP = '6282228689481';

export const SCHOOL_MEMBERS: SchoolMember[] = [
  { id: 'm1', name: 'Dr. Sarah Chen', role: 'Teacher', department: 'Physics', avatar: '/media/avatar.jpg' },
  { id: 'm2', name: 'Prof. James Wilson', role: 'Teacher', department: 'Mathematics', avatar: '/media/avatar.jpg' },
  { id: 'm3', name: 'Ms. Emily Blunt', role: 'Teacher', department: 'English', avatar: '/media/avatar.jpg' },
  { id: 'm4', name: 'Mr. David Malan', role: 'Teacher', department: 'Computer Science', avatar: '/media/avatar.jpg' },
  { id: 'm5', name: 'Dr. Robert Langdon', role: 'Teacher', department: 'History', avatar: '/media/avatar.jpg' },
  { id: 'm6', name: 'John Doe', role: 'Staff', department: 'Administration', avatar: '/media/avatar.jpg' },
  { id: 'm7', name: 'Jane Smith', role: 'Staff', department: 'Library', avatar: '/media/avatar.jpg' },
  { id: 'm8', name: 'Michael Brown', role: 'Employee', department: 'Maintenance', avatar: '/media/avatar.jpg' },
  { id: 'm9', name: 'Sarah Wilson', role: 'Employee', department: 'Security', avatar: '/media/avatar.jpg' },
  { id: 'm10', name: 'Alexander Pierce', role: 'Student', department: '12th Grade', avatar: '/media/avatar.jpg' },
  { id: 'm11', name: 'Emma Watson', role: 'Student', department: '11th Grade', avatar: '/media/avatar.jpg' },
  { id: 'm12', name: 'Liam Neeson', role: 'Student', department: '10th Grade', avatar: '/media/avatar.jpg' },
];

export const MOCK_STUDENT: Student = {
  id: 'STU-2024-001',
  name: 'Alexander Pierce',
  email: 'a.pierce@scholaris.edu',
  grade: '12th Grade - Science',
  avatar: '/media/avatar.jpg',
  attendance: 94,
  gpa: 3.85,
};

export const COURSES: Course[] = [
  { id: 'c1', name: 'Advanced Physics', code: 'PHY401', teacher: 'Dr. Sarah Chen', room: 'Lab 302', color: '#6366f1', whatsapp: '6282228689481' },
  { id: 'c2', name: 'Calculus BC', code: 'MAT402', teacher: 'Prof. James Wilson', room: 'Room 105', color: '#ec4899', whatsapp: '6282228689481' },
  { id: 'c3', name: 'English Literature', code: 'ENG401', teacher: 'Ms. Emily Blunt', room: 'Library A', color: '#f59e0b', whatsapp: '6282228689481' },
  { id: 'c4', name: 'Computer Science', code: 'CS405', teacher: 'Mr. David Malan', room: 'Tech Hub', color: '#10b981', whatsapp: '6282228689481' },
  { id: 'c5', name: 'World History', code: 'HIS401', teacher: 'Dr. Robert Langdon', room: 'Room 204', color: '#8b5cf6', whatsapp: '6282228689481' },
];

export const SCHEDULE: ScheduleItem[] = [
  { id: 's1', courseId: 'c1', day: 1, startTime: '08:00', endTime: '09:30' },
  { id: 's2', courseId: 'c2', day: 1, startTime: '10:00', endTime: '11:30' },
  { id: 's3', courseId: 'c4', day: 1, startTime: '13:00', endTime: '14:30' },
  { id: 's4', courseId: 'c3', day: 2, startTime: '09:00', endTime: '10:30' },
  { id: 's5', courseId: 'c5', day: 2, startTime: '11:00', endTime: '12:30' },
  { id: 's6', courseId: 'c1', day: 3, startTime: '08:00', endTime: '09:30' },
  { id: 's7', courseId: 'c2', day: 3, startTime: '10:00', endTime: '11:30' },
  { id: 's8', courseId: 'c4', day: 4, startTime: '09:00', endTime: '10:30' },
  { id: 's9', courseId: 'c3', day: 4, startTime: '11:00', endTime: '12:30' },
  { id: 's10', courseId: 'c5', day: 5, startTime: '08:30', endTime: '10:00' },
  { id: 's11', courseId: 'c1', day: 5, startTime: '10:30', endTime: '12:00' },
  { id: 's12', courseId: 'c4', day: 6, startTime: '10:00', endTime: '12:00' }, // Saturday Club
  { id: 's13', courseId: 'c2', day: 0, startTime: '14:00', endTime: '16:00' }, // Sunday Study Group
];

export const ASSIGNMENTS: Assignment[] = [
  { id: 'a1', courseId: 'c1', title: 'Quantum Mechanics Problem Set', dueDate: '2024-03-15', status: 'pending', priority: 'high' },
  { id: 'a2', courseId: 'c4', title: 'React Component Architecture', dueDate: '2024-03-12', status: 'submitted', priority: 'medium' },
  { id: 'a3', courseId: 'c2', title: 'Integration by Parts Quiz', dueDate: '2024-03-10', status: 'graded', priority: 'low' },
  { id: 'a4', courseId: 'c5', title: 'Renaissance Essay', dueDate: '2024-03-20', status: 'pending', priority: 'medium' },
  { id: 'a5', courseId: 'c3', title: 'Shakespeare Analysis', dueDate: '2024-03-25', status: 'pending', priority: 'high' },
  { id: 'a6', courseId: 'c1', title: 'Lab Report: Thermodynamics', dueDate: '2024-03-28', status: 'pending', priority: 'medium' },
];

export const GRADE_HISTORY: GradeRecord[] = [
  { subject: 'Math', score: 92, fullMark: 100, date: '2024-01' },
  { subject: 'Physics', score: 88, fullMark: 100, date: '2024-01' },
  { subject: 'English', score: 95, fullMark: 100, date: '2024-01' },
  { subject: 'CS', score: 98, fullMark: 100, date: '2024-01' },
  { subject: 'History', score: 85, fullMark: 100, date: '2024-01' },
];

export const NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'Annual Science Fair 2024',
    summary: 'Join us for a showcase of innovation and creativity from our talented students.',
    category: 'Event',
    date: 'Mar 25, 2024',
    image: '/media/science.jpg',
  },
  {
    id: 'n2',
    title: 'New Library Resources Available',
    summary: 'We have added over 500 new digital journals and e-books to our collection.',
    category: 'Academic',
    date: 'Mar 10, 2024',
    image: '/media/library.jpg',
  },
  {
    id: 'n3',
    title: 'Mid-Term Break Announcement',
    summary: 'The school will be closed from April 1st to April 5th for the spring break.',
    category: 'Announcement',
    date: 'Mar 05, 2024',
    image: '/media/break.jpg',
  },
];
