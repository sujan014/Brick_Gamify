//export const box_size = 32;
export const box_size = 25; // 32*25 = 800
export const half_grid_size = 12;
export const next_obj_grid_size = 5;
export const medium_grid = 5;
export const small_grid = 4;

// get random number between min(inclusive) and max(exclusive)
export function getRandomInt(min: number, max: number) {
  const r = Math.random() * (max - min) + min;
  return Math.trunc(r);
}
