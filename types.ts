export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  template: string;
  icon: string;
  defaultAspectRatio: AspectRatio;
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface GenerationResult {
  imageUrl: string | null;
  prompt: string;
  timestamp: number;
}
