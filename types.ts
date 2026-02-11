
export interface SlideContent {
  id: number;
  title: string;
  body: string[];
  emoji: string;
  illustration: 'teddy' | 'hug' | 'blush' | 'heart' | 'world' | 'big-teddy';
}

export type IllustrationType = SlideContent['illustration'];
