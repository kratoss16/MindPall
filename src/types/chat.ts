export type Gender = 'male' | 'female' | 'other' | 'prefer-not-to-say';

export type MentalHealthConcern = 
  | 'stress'
  | 'anxiety'
  | 'depression'
  | 'overthinking'
  | 'loneliness'
  | 'anger'
  | 'sleep'
  | 'social-anxiety'
  | 'other';

export type AgeGroup = 'child' | 'teen' | 'adult' | 'senior';

export type DistressLevel = 'mild' | 'moderate' | 'high';

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  concern: MentalHealthConcern;
  otherConcern?: string;
  ageGroup: AgeGroup;
}

export interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  options?: ChatOption[];
  inputType?: 'text' | 'number' | 'options' | 'multi-select';
}

export interface ChatOption {
  label: string;
  value: string;
  weight?: number; // For assessment scoring
}

export interface AssessmentResult {
  score: number;
  level: DistressLevel;
  responses: { question: string; answer: string; weight: number }[];
}

export type OnboardingStep = 
  | 'welcome'
  | 'name'
  | 'age'
  | 'gender'
  | 'concern'
  | 'complete';

export type ChatPhase = 'onboarding' | 'assessment' | 'results' | 'recommendations';
