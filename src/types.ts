export type Niche =
  | 'gaming'
  | 'finance'
  | 'vlog'
  | 'commentary'
  | 'storytelling'
  | 'tech'
  | 'fitness'
  | 'education'
  | 'food'
  | 'music';

export const NICHES: { value: Niche; label: string }[] = [
  { value: 'gaming', label: 'Gaming' },
  { value: 'finance', label: 'Finance' },
  { value: 'vlog', label: 'Vlog' },
  { value: 'commentary', label: 'Commentary' },
  { value: 'storytelling', label: 'Storytelling' },
  { value: 'tech', label: 'Tech' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'education', label: 'Education' },
  { value: 'food', label: 'Food' },
  { value: 'music', label: 'Music' },
];

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  niche: Niche;
  created_at: string;
}

export interface Thumbnail {
  id: string;
  project_id: string;
  user_id: string;
  image_url: string;        // URL or data URI from mock generator
  prompt_used: string;
  style_tags: string[];
  hook?: string;            // emotional hook line
  composition?: string;     // composition layout
  expression?: string;      // facial expression suggestion
  palette?: string[];       // hex colors
  text_overlay?: string;    // text rendered on the thumbnail
  ctr_score?: number;       // 0-100 mocked CTR estimate
  created_at: string;
}

export interface StyleProfile {
  id: string;
  user_id: string;
  name: string;
  reference_images: string[];
  extracted_style: {
    palette: string[];
    composition: string;
    text_style: string;
    emotional_tone: string;
  };
  created_at: string;
}

export interface FeedItem {
  id: string;
  title: string;
  niche: Niche;
  image_url: string;
  author: string;
  ctr: number;
}
