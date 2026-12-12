import type { Subject, Task, Expense, Achievement, Goal, TimeEntry, Event, StudyGroup, MediaFile, StudentProfile } from '../types';

export const studentProfile: StudentProfile = {
  name: 'Aryan Mehta',
  rollNumber: 'CE21CS047',
  college: 'Dhirubhai Ambani Institute of Information & Communication Technology',
  branch: 'Computer Engineering',
  semester: 5,
  year: 3,
  cgpa: 8.4,
  avatar: 'AM',
  email: 'aryan.mehta@daiict.ac.in',
};

export const subjects: Subject[] = [
  {
    id: 's1', name: 'Database Management Systems', code: 'CE301', credits: 4,
    professor: 'Dr. Priya Sharma', attendanceTotal: 42, attendancePresent: 36,
    marks: { internal: 28, external: 55, total: 83, max: 100 },
    assignments: [
      { id: 'a1', title: 'ER Diagram – Hospital Management', subjectId: 's1', dueDate: '2026-12-13', status: 'pending', priority: 'high' },
      { id: 'a2', title: 'SQL Normalization Report', subjectId: 's1', dueDate: '2026-12-16', status: 'pending', priority: 'medium' },
    ],
    color: '#7c3aed'
  },
  {
    id: 's2', name: 'Operating Systems', code: 'CE302', credits: 4,
    professor: 'Dr. Rajan Patel', attendanceTotal: 40, attendancePresent: 32,
    marks: { internal: 22, external: 48, total: 70, max: 100 },
    assignments: [
      { id: 'a3', title: 'Process Scheduling Simulation', subjectId: 's2', dueDate: '2026-12-15', status: 'pending', priority: 'high' },
    ],
    color: '#06b6d4'
  },
  {
    id: 's3', name: 'Computer Networks', code: 'CE303', credits: 3,
    professor: 'Prof. Meena Joshi', attendanceTotal: 38, attendancePresent: 35,
    marks: { internal: 32, external: 62, total: 94, max: 100 },
    assignments: [],
    color: '#10b981'
  },
  {
    id: 's4', name: 'Software Engineering', code: 'CE304', credits: 3,
    professor: 'Dr. Sanjay Kumar', attendanceTotal: 36, attendancePresent: 28,
    marks: { internal: 25, external: 50, total: 75, max: 100 },
    assignments: [
      { id: 'a4', title: 'Software Requirements Specification', subjectId: 's4', dueDate: '2026-12-14', status: 'overdue', priority: 'high' },
    ],
    color: '#f59e0b'
  },
  {
    id: 's5', name: 'Theory of Computation', code: 'CE305', credits: 3,
    professor: 'Prof. Anita Verma', attendanceTotal: 35, attendancePresent: 29,
    marks: { internal: 18, external: 40, total: 58, max: 100 },
    assignments: [
      { id: 'a5', title: 'Automata and Grammar Exercises', subjectId: 's5', dueDate: '2026-12-18', status: 'pending', priority: 'medium' },
    ],
    color: '#ef4444'
  },
  {
    id: 's6', name: 'Cloud Computing', code: 'CE306', credits: 3,
    professor: 'Dr. Vikram Nair', attendanceTotal: 30, attendancePresent: 28,
    marks: { internal: 35, external: 60, total: 95, max: 100 },
    assignments: [
      { id: 'a6', title: 'AWS Architecture Design', subjectId: 's6', dueDate: '2026-12-20', status: 'pending', priority: 'low' },
    ],
    color: '#8b5cf6'
  },
];

export const tasks: Task[] = [
  { id: 't1', title: 'Complete DBMS ER Diagram', description: 'Hospital management ER diagram with all entities', dueDate: '2026-12-13', priority: 'high', status: 'in_progress', category: 'Assignment' },
  { id: 't2', title: 'Study OS Scheduling Algorithms', description: 'Round Robin, SJF, FCFS revision', dueDate: '2026-12-13', priority: 'high', status: 'todo', category: 'Study' },
  { id: 't3', title: 'Group Project – CampusOS Demo', description: 'Final demo preparation with team', dueDate: '2026-12-14', priority: 'high', status: 'in_progress', category: 'Project' },
  { id: 't4', title: 'SRS Document – SE Assignment', description: 'Already overdue! Submit ASAP', dueDate: '2026-12-14', priority: 'high', status: 'todo', category: 'Assignment', aiGenerated: false },
  { id: 't5', title: 'Practice SQL Queries', description: 'Complex joins and subqueries', dueDate: '2026-12-15', priority: 'medium', status: 'todo', category: 'Study' },
  { id: 't6', title: 'Review TOC Automata Notes', description: 'DFA, NFA, PDA revision', dueDate: '2026-12-16', priority: 'medium', status: 'todo', category: 'Study' },
  { id: 't7', title: 'Upload CN Lab Report', description: 'Socket programming lab', dueDate: '2026-12-17', priority: 'low', status: 'todo', category: 'Practical' },
  { id: 't8', title: 'AWS Hackathon Submission', description: 'Final submission with README', dueDate: '2026-12-12', priority: 'high', status: 'in_progress', category: 'Project' },
];

export const expenses: Expense[] = [
  { id: 'e1', title: 'Mess Food (Weekly)', amount: 850, category: 'Food', date: '2026-12-01' },
  { id: 'e2', title: 'College Bus Pass', amount: 600, category: 'Transportation', date: '2026-12-01' },
  { id: 'e3', title: 'Data Structures Book', amount: 420, category: 'Books', date: '2026-12-03' },
  { id: 'e4', title: 'Canteen & Snacks', amount: 340, category: 'Food', date: '2026-12-05' },
  { id: 'e5', title: 'GitHub Pro (Student)', amount: 0, category: 'Subscriptions', date: '2026-12-06' },
  { id: 'e6', title: 'Uber to College', amount: 180, category: 'Transportation', date: '2026-12-08' },
  { id: 'e7', title: 'Stationery & Pens', amount: 95, category: 'Stationery', date: '2026-12-09' },
  { id: 'e8', title: 'AWS Hackathon Registration', amount: 200, category: 'College fees', date: '2026-12-10' },
  { id: 'e9', title: 'Movie – Interstellar Re-release', amount: 250, category: 'Entertainment', date: '2026-12-11' },
  { id: 'e10', title: 'Mess Food (Weekly)', amount: 820, category: 'Food', date: '2026-12-08' },
];

export const achievements: Achievement[] = [
  { id: 'ac1', title: 'AWS Certified Cloud Practitioner', category: 'Certification', organization: 'Amazon Web Services', date: '2026-11-15', description: 'Passed AWS CCP exam with 892/1000 score', skills: ['AWS', 'Cloud Architecture', 'EC2', 'S3'], verified: true },
  { id: 'ac2', title: '2nd Place – Smart India Hackathon', category: 'Hackathon', organization: 'Ministry of Education, India', date: '2026-10-20', description: 'Built an AI-powered rural education platform', skills: ['React', 'Python', 'AI/ML', 'Team Leadership'], verified: true },
  { id: 'ac3', title: 'LeetCode 300 Problems Badge', category: 'Coding', organization: 'LeetCode', date: '2026-09-30', description: 'Solved 300+ coding problems across all difficulty levels', skills: ['DSA', 'Problem Solving', 'C++', 'Python'], verified: false },
  { id: 'ac4', title: 'Inter-College Badminton – Gold', category: 'Sports', organization: 'DAIICT Sports Board', date: '2026-11-05', description: 'Won gold medal in singles category', skills: ['Badminton', 'Sports', 'Competitive Spirit'], verified: true },
];

export const goals: Goal[] = [
  { id: 'g1', title: 'Achieve CGPA 9.0 by Semester 6', targetValue: 9.0, currentValue: 8.4, unit: 'CGPA', deadline: '2027-05-01', category: 'Academic', private: true },
  { id: 'g2', title: 'Solve 500 LeetCode Problems', targetValue: 500, currentValue: 312, unit: 'problems', deadline: '2027-03-01', category: 'Coding', private: true },
  { id: 'g3', title: 'Complete 3 AWS Certifications', targetValue: 3, currentValue: 1, unit: 'certs', deadline: '2027-06-01', category: 'Certification', private: true },
];

export const timeEntries: TimeEntry[] = [
  { id: 'te1', activity: 'DBMS Lecture', category: 'College', duration: 60, date: '2026-12-12' },
  { id: 'te2', activity: 'OS Lab Practical', category: 'College', duration: 120, date: '2026-12-12' },
  { id: 'te3', activity: 'Self Study – CN', category: 'Self-study', duration: 90, date: '2026-12-11' },
  { id: 'te4', activity: 'CampusOS Hackathon Coding', category: 'Coding', duration: 240, date: '2026-12-12' },
  { id: 'te5', activity: 'Badminton Practice', category: 'Sports', duration: 60, date: '2026-12-11' },
  { id: 'te6', activity: 'Netflix – Dark Season 3', category: 'Entertainment', duration: 90, date: '2026-12-10' },
  { id: 'te7', activity: 'Sleep', category: 'Sleep', duration: 420, date: '2026-12-11' },
  { id: 'te8', activity: 'Group Project Meeting', category: 'Projects', duration: 75, date: '2026-12-12' },
  { id: 'te9', activity: 'Self Study – TOC', category: 'Self-study', duration: 60, date: '2026-12-10' },
  { id: 'te10', activity: 'Travel to Campus', category: 'Travel', duration: 45, date: '2026-12-12' },
];

export const events: Event[] = [
  { id: 'ev1', title: 'DBMS Internal Examination', type: 'Exam', date: '2026-12-14', location: 'Block A – Room 203', registered: true, description: 'Covers SQL, Normalization, Transactions' },
  { id: 'ev2', title: 'Inter-College Badminton Tournament', type: 'Sports', date: '2026-12-13', location: 'Sports Complex', registered: true, description: 'Singles and doubles categories' },
  { id: 'ev3', title: 'AWS re:Invent Student Program', type: 'Workshop', date: '2026-12-20', location: 'Online', registered: false, description: 'AWS Architecture workshops and sessions' },
  { id: 'ev4', title: 'Software Engineering Project Demo', type: 'Academic', date: '2026-12-16', location: 'Block B – Lab 2', registered: true, description: 'Final semester project demonstration' },
];

export const studyGroups: StudyGroup[] = [
  {
    id: 'sg1', name: 'DBMS Warriors', subject: 'Database Management Systems',
    members: ['Aryan Mehta', 'Priya Shah', 'Rohit Gupta', 'Nisha Patel'],
    inviteCode: 'DBMS-2847',
    tasks: [
      { id: 'sgt1', title: 'Create practice question bank', description: '', dueDate: '2026-12-13', priority: 'high', status: 'in_progress', category: 'Study' },
    ],
    messages: [
      { id: 'msg1', sender: 'Priya Shah', content: 'Did everyone revise Normalization up to BCNF?', timestamp: '2026-12-12T10:30:00' },
      { id: 'msg2', sender: 'Rohit Gupta', content: 'Yes! Also prepared transaction and ACID notes', timestamp: '2026-12-12T10:45:00' },
      { id: 'msg3', sender: 'Aryan Mehta', content: 'Let\'s meet at 4PM in the library today', timestamp: '2026-12-12T11:00:00' },
    ]
  },
  {
    id: 'sg2', name: 'CampusOS Dev Team', subject: 'Cloud Computing Project',
    members: ['Aryan Mehta', 'Dev Bhatt', 'Kavya Joshi'],
    inviteCode: 'CAMP-9341',
    tasks: [
      { id: 'sgt2', title: 'Backend API endpoints', description: '', dueDate: '2026-12-14', priority: 'high', status: 'in_progress', category: 'Project' },
      { id: 'sgt3', title: 'AWS deployment setup', description: '', dueDate: '2026-12-15', priority: 'medium', status: 'todo', category: 'Project' },
    ],
    messages: [
      { id: 'msg4', sender: 'Dev Bhatt', content: 'The Bedrock integration is working!', timestamp: '2026-12-12T09:00:00' },
      { id: 'msg5', sender: 'Kavya Joshi', content: 'Frontend dashboard looks amazing 🔥', timestamp: '2026-12-12T09:15:00' },
    ]
  },
];

export const mediaFiles: MediaFile[] = [
  { id: 'mf1', name: 'AWS_CCP_Certificate.pdf', type: 'pdf', size: 245000, folder: 'Certificates', uploadedAt: '2026-11-16', tags: ['AWS', 'Certification'], favorite: true },
  { id: 'mf2', name: 'DBMS_Notes_Unit3.pdf', type: 'pdf', size: 1240000, folder: 'Academics', uploadedAt: '2026-12-01', tags: ['DBMS', 'Notes'], favorite: false },
  { id: 'mf3', name: 'SIH_Winning_Moment.jpg', type: 'image', size: 3200000, folder: 'Events', uploadedAt: '2026-10-21', tags: ['Hackathon', 'Award'], favorite: true },
  { id: 'mf4', name: 'CampusOS_Architecture.pdf', type: 'pdf', size: 890000, folder: 'Projects', uploadedAt: '2026-12-10', tags: ['AWS', 'Architecture', 'Project'], favorite: false },
  { id: 'mf5', name: 'Badminton_Gold_Medal.jpg', type: 'image', size: 1800000, folder: 'Sports', uploadedAt: '2026-11-06', tags: ['Sports', 'Achievement'], favorite: true },
];

export const monthlyBudget = 8000;

export function calculateSGPA(subjects: Subject[]): number {
  let totalWeighted = 0;
  let totalCredits = 0;
  for (const s of subjects) {
    const pct = (s.marks.total / s.marks.max) * 100;
    let grade = 0;
    if (pct >= 90) grade = 10;
    else if (pct >= 80) grade = 9;
    else if (pct >= 70) grade = 8;
    else if (pct >= 60) grade = 7;
    else if (pct >= 50) grade = 6;
    else if (pct >= 45) grade = 5;
    else grade = 0;
    totalWeighted += grade * s.credits;
    totalCredits += s.credits;
  }
  return totalCredits > 0 ? Math.round((totalWeighted / totalCredits) * 10) / 10 : 0;
}

export function getAttendancePct(s: Subject): number {
  return Math.round((s.attendancePresent / s.attendanceTotal) * 100);
}

export function getTotalExpenses(expenses: Expense[]): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}
