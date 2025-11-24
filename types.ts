export interface CVAnalysisFormData {
  position: string;
  industry: string;
  file: File | null;
}

export interface AnalysisResult {
  rawText: string;
  atsScore: number; // Parsed from the text
  interviewReady: string; // A/B/C/D
  interviewProbability: string; // e.g., "75%"
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}