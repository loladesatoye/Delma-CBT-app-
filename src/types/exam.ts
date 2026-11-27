export type SubjectName =
  | 'Mathematics'
  | 'English Language'
  | 'Biology'
  | 'Chemistry'
  | 'Physics'
  | 'Economics'
  | 'Government';

export type ExamPhase = 'login' | 'exam' | 'result';

export interface Question {
  id: string;
  question: string;
  options: [string, string, string, string];
  answer: number;
  topic: string;
  explanation: string;
}

export interface SubjectExamConfig {
  name: SubjectName;
  code: string;
  durationSeconds: number;
  passPercentage: number;
  topics: string[];
  questions: Question[];
}

export interface CandidateInfo {
  fullName: string;
  admissionNumber: string;
  subject: SubjectName;
}

export interface ExamSubmission {
  candidate: CandidateInfo;
  answers: Record<number, number>;
  flagged: Record<number, boolean>;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
  timeTakenSeconds: number;
  timedOut: boolean;
  submittedAt: string;
}
