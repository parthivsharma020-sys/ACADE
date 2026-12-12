export interface Subject {
  id: string;
  name: string;
  code: string;
  credits: number;
  professor: string;
  attendanceTotal: number;
  attendancePresent: number;
  marks: { internal: number; external: number; total: number; max: number };
  assignments: Assignment[];
  color: string;
}

export interface Assignment {
  id: string;
  title: string;
  subjectId: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'overdue';
  priority: 'high' | 'medium' | 'low';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'in_progress' | 'done';
  category: string;
  aiGenerated?: boolean;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  note?: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: string;
  organization: string;
  date: string;
  description: string;
  skills: string[];
  fileUrl?: string;
  verified: boolean;
}

export interface Goal {
  id: string;
  title: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
  category: string;
  private: boolean;
}

export interface TimeEntry {
  id: string;
  activity: string;
  category: string;
  duration: number; // minutes
  date: string;
  startTime?: string;
  endTime?: string;
}

export interface Event {
  id: string;
  title: string;
  type: string;
  date: string;
  location: string;
  registered: boolean;
  description: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  members: string[];
  subject: string;
  inviteCode: string;
  tasks: Task[];
  messages: GroupMessage[];
}

export interface GroupMessage {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
}

export interface MediaFile {
  id: string;
  name: string;
  type: string;
  size: number;
  folder: string;
  uploadedAt: string;
  url?: string;
  tags: string[];
  favorite: boolean;
}

export interface AgentAction {
  id: string;
  tool: string;
  input: string;
  output: string;
  status: 'running' | 'done' | 'error';
  timestamp: string;
  duration?: number;
}

export interface StudentProfile {
  name: string;
  rollNumber: string;
  college: string;
  branch: string;
  semester: number;
  year: number;
  cgpa: number;
  avatar: string;
  email: string;
}
