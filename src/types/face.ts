export type RoleType = 'sheng' | 'dan' | 'jing' | 'chou';

export type PatternType = 'yuanbao' | 'taiji' | 'flame' | 'bat';

export interface FaceRegionColors {
  faceBase: string;
  forehead: string;
  leftEyeSocket: string;
  rightEyeSocket: string;
  leftCheek: string;
  rightCheek: string;
  mouth: string;
  eyebrowPattern: string;
}

export interface PatternItem {
  id: string;
  type: PatternType;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  color: string;
}

export interface ColorScheme {
  id: string;
  name: string;
  character: string;
  description: string;
  regions: FaceRegionColors;
}

export interface RoleTemplate {
  id: RoleType;
  name: string;
  description: string;
  colorSchemes: ColorScheme[];
}

export interface FaceState {
  roleType: RoleType;
  colorSchemeId: string;
  regions: FaceRegionColors;
  patterns: PatternItem[];
  characterName: string;
  roleDescription: string;
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: number;
}

export interface Work {
  id: string;
  author: string;
  characterName: string;
  roleType: RoleType;
  regions: FaceRegionColors;
  patterns: PatternItem[];
  likes: string[];
  comments: Comment[];
  createdAt: number;
  description?: string;
  previewDataUrl?: string;
}

export type SortType = 'latest' | 'hottest';

export interface ShareConfig {
  roleType: RoleType;
  regions: FaceRegionColors;
  patterns: PatternItem[];
  characterName: string;
  author?: string;
}
