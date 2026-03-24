
export interface CraftData {
  context: string;
  role: string;
  action: string;
  format: string;
  tone: string;
}

export interface SavedPrompt extends CraftData {
  id: string;
  timestamp: number;
  generatedPrompt: string;
}
