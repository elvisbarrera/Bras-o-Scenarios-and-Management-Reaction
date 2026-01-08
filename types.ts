
export enum AnswerType {
  REACTIVE = 'REACTIVE',
  POLICY = 'POLICY',
  EXCELLENCE = 'EXCELLENCE'
}

export interface DecisionOption {
  description: string;
  type: AnswerType;
  points: number;
  explanation: string; // Strategic reasoning why this choice was made
}

export interface ScenarioQuestion {
  id: number;
  question: string;
  scenario: string;
  options: DecisionOption[];
}
