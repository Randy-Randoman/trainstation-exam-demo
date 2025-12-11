export type ViewState = 'landing' | 'lab' | 'expert' | 'onboarding';

export interface ExpertProfile {
  id: string;
  name: string;
  title: string;
  specialty: string;
  verified: boolean;
  rating: number; // 0-5
  hourlyRate: number;
  tags: string[];
  imageUrl: string;
}

export interface MatchReport {
  summary: string;
  fitScore: number; // 0-100
  expert: ExpertProfile;
  reasoning: string;
}

export interface OnboardingTask {
  domain: string;
  scenario: string;
  instructions: string;
}
