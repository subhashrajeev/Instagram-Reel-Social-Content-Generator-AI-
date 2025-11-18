export type LLMProvider = 'claude' | 'openai';

export interface LLMConfig {
  provider: LLMProvider;
  apiKey: string;
  model?: string;
}

export interface PromptTemplates {
  captions: string;
  hashtags: string;
  reelScript: string;
  thumbnailText: string;
  storyboard: string;
}

export interface GeneratedContent {
  captions: string[];
  hashtags: string[];
  reelScript: {
    duration: string;
    scenes: ReelScene[];
    fullScript: string;
  };
  thumbnailText: string[];
  storyboard: StoryboardFrame[];
}

export interface ReelScene {
  timestamp: string;
  duration: string;
  description: string;
  voiceOver?: string;
  visuals: string;
  transition?: string;
}

export interface StoryboardFrame {
  frameNumber: number;
  timestamp: string;
  description: string;
  visualElements: string[];
  cameraAngle?: string;
  notes?: string;
}

export interface ContentDraft {
  id: string;
  projectName: string;
  imageUrl?: string;
  content: GeneratedContent;
  createdAt: string;
  updatedAt: string;
  scheduledFor?: string;
}

export interface GenerateContentRequest {
  imageBase64?: string;
  projectDescription: string;
  style?: string;
  targetAudience?: string;
  customPrompts?: Partial<PromptTemplates>;
}

export interface GenerateContentResponse {
  success: boolean;
  content?: GeneratedContent;
  error?: string;
}
