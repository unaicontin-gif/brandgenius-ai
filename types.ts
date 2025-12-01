export interface LogoConfig {
  brandName: string;
  niche: string;
  style: string;
  colorPalette: string;
}

export interface GeneratedLogo {
  id: string;
  imageUrl: string;
  prompt: string;
  timestamp: number;
  isUnlocked?: boolean; // New property to track if the logo has been paid for
}

export enum GeneratorState {
  IDLE = 'IDLE',
  GENERATING_IDEA = 'GENERATING_IDEA',
  GENERATING_IMAGE = 'GENERATING_IMAGE',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface BrandIdea {
  name: string;
  description: string;
  suggestedNiche: string;
}