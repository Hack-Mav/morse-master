import type { Character } from './character';

export interface Lesson {
  id: number;
  title: string;
  description: string;
  category: string;         // 'letters' | 'digits' | 'punctuation' | 'mixed'
  characters: Character[];
  completed: boolean;
}
