import { tetrisObjType } from '../index/types';

export const tetris_objects: tetrisObjType[] = [
  {
    // -
    id: 0,
    height: 1,
    length: 1,
    position: [[0, 0]],
  },
  {
    // --
    id: 1,
    height: 1,
    length: 2,
    position: [
      //(x,y)
      [0, 0],
      [1, 0],
    ],
  },
  {
    // ---
    id: 2,
    height: 1,
    length: 3,
    position: [
      [0, 0],
      [1, 0],
      [2, 0],
    ],
  },
  {
    // ----
    id: 3,
    height: 1,
    length: 4,
    position: [
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
    ],
  },
  {
    // -----
    id: 4,
    height: 1,
    length: 5,
    position: [
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
      [4, 0],
    ],
  },
  {
    // 2x2 box
    id: 5,
    height: 2,
    length: 2,
    position: [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ],
  },
  {
    // 3x3 box
    id: 6,
    height: 3,
    length: 3,
    position: [
      [0, 0],
      [1, 0],
      [2, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [0, 2],
      [1, 2],
      [2, 2],
    ],
  },
  {
    // 2 length bar
    id: 7,
    height: 2,
    length: 1,
    position: [
      [0, 0],
      [0, 1],
    ],
  },
  {
    // 3 length bar
    id: 8,
    height: 3,
    length: 1,
    position: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
  },
  {
    // 4 length bar
    id: 9,
    height: 4,
    length: 1,
    position: [
      [0, 0],
      [0, 1],
      [0, 2],
      [0, 3],
    ],
  },
  {
    // 5 length bar
    id: 10,
    height: 5,
    length: 1,
    position: [
      [0, 0],
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  },
  {
    // small T
    id: 11,
    height: 2,
    length: 3,
    position: [
      [0, 0],
      [1, 0],
      [2, 0],
      [1, 1],
    ],
  },
  {
    // inverted small T
    id: 12,
    height: 2,
    length: 3,
    position: [
      [1, 0],
      [0, 1],
      [1, 1],
      [2, 1],
    ],
  },
  {
    // |
    //-|
    // |
    id: 13,
    height: 3,
    length: 2,
    position: [
      [1, 0],
      [0, 1],
      [1, 1],
      [1, 2],
    ],
  },
  {
    // |
    // |-
    // |
    id: 14,
    height: 3,
    length: 2,
    position: [
      [0, 0],
      [0, 1],
      [1, 1],
      [0, 2],
    ],
  },
  {
    // -|
    //  |
    id: 15,
    height: 2,
    length: 2,
    position: [
      [0, 0],
      [1, 0],
      [1, 1],
    ],
  },
  {
    // |-
    // |
    id: 16,
    height: 2,
    length: 2,
    position: [
      [0, 0],
      [1, 0],
      [0, 1],
    ],
  },
  {
    // |
    // |-
    id: 17,
    height: 2,
    length: 2,
    position: [
      [0, 0],
      [0, 1],
      [1, 1],
    ],
  },
  {
    // |
    //-|
    id: 18,
    height: 2,
    length: 2,
    position: [
      [1, 0],
      [0, 1],
      [1, 1],
    ],
  },
  {
    // |-
    // |
    // |
    id: 19,
    height: 3,
    length: 2,
    position: [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 0],
    ],
  },
  {
    //-|
    // |
    // |
    id: 20,
    height: 3,
    length: 2,
    position: [
      [0, 0],
      [1, 0],
      [1, 1],
      [1, 2],
    ],
  },
  {
    // |
    // |
    //-|
    id: 21,
    height: 3,
    length: 2,
    position: [
      [0, 2],
      [1, 0],
      [1, 1],
      [1, 2],
    ],
  },
  {
    // |
    // |
    // |-
    id: 22,
    height: 3,
    length: 2,
    position: [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    // ---
    //   |
    id: 23,
    height: 2,
    length: 3,
    position: [
      [0, 0],
      [1, 0],
      [2, 0],
      [2, 1],
    ],
  },
  {
    // ---
    // |
    id: 24,
    height: 2,
    length: 3,
    position: [
      [0, 0],
      [1, 0],
      [2, 0],
      [0, 1],
    ],
  },
  {
    // |
    // ---
    id: 25,
    height: 2,
    length: 3,
    position: [
      [0, 0],
      [0, 1],
      [1, 1],
      [2, 1],
    ],
  },
  {
    //   |
    // ---
    id: 26,
    height: 2,
    length: 3,
    position: [
      [2, 0],
      [0, 1],
      [1, 1],
      [2, 1],
    ],
  },
];
