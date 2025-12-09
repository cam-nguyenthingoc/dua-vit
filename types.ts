export interface Duck {
  id: string;
  name: string;
  progress: number; // 0 to 100
  speed: number;
  color: string;
  lane: number;
  finishedRank?: number;
}

export enum GameStatus {
  SETUP = 'SETUP',
  RACING = 'RACING',
  PAUSED = 'PAUSED',
  FINISHED = 'FINISHED'
}

export interface PlayerInput {
  name: string;
}