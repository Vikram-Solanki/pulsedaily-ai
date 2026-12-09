export type UserRole = 'Software Engineer' | 'Product Manager' | 'Founder / Exec';

export type TopicBeat = 'For you' | 'Following' | 'Agentic AI' | 'Cloud & Infra' | 'Product & Strategy';

export interface Story {
  id: string | number;
  headline: string;
  publisher: string;
  publisherInitials: string;
  publisherColor?: string;
  timeAgo: string;
  groundedSources: number | string;
  beat: 'Agentic AI' | 'Cloud & Infra' | 'Product & Strategy';
  isBreaking?: boolean;
  tldrBullets: [string, string, string]; // exactly 3 crisp bullets
  roleImpact: {
    'Software Engineer': string;
    'Product Manager': string;
    'Founder / Exec': string;
  };
  url: string;
  coverageCount: number;
}

export interface RadarAlert {
  id: string;
  urgency: 'CRITICAL' | 'HARDWARE' | 'POLICY' | 'BREAKING';
  headline: string;
  timeAgo: string;
  source: string;
}

export interface SavedArticle {
  id: string;
  title: string;
  source: string;
  readTime?: string;
  progressPercent: number; // 0 to 100
  url: string;
}
