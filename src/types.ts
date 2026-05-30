export type ScreenState = 'password' | 'welcome' | 'message' | 'gallery' | 'final';

export interface MemoryItem {
  id: number;
  url: string;
  caption: string;
  isCustom?: boolean;
}

export interface FloatingHeart {
  id: number;
  x: number; // percentage width
  size: number;
  delay: number;
  duration: number;
  color: string;
}
