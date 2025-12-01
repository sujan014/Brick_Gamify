export type tetrisObjType = {
  id: number;
  height: number;
  length: number;
  position: number[][];
};

export type snakeObjType = {
  position: number[];
};

export type coordinate = {
  x: number;
  y: number;
};

export type snakeDirection = 'Left' | 'Right' | 'Up' | 'Down';
