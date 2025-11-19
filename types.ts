export enum TimeOfDay {
  DAY = 'DAY',
  NIGHT = 'NIGHT',
}

export interface StoryState {
  text: string;
  loading: boolean;
  error: string | null;
}

export interface SceneProps {
  speed: number; // 0 to 2
  timeOfDay: TimeOfDay;
  isPlaying: boolean;
}