'use client';

import { useRouter } from 'next/navigation';

export default function Game_Icons() {
  const router = useRouter();

  const clickTetris = () => {
    router.push('/tetris');
  };
  const clickSnake = () => {
    router.push('/snake');
  };

  return (
    <div className="w-[50vw] flex justify-evenly mx-auto mt-56">
      <div
        className="w-52 border border-gray-400 rounded-2xl h-52 
                    flex items-center justify-center 
                    text-4xl hover:cursor-pointer"
        onClick={clickTetris}
      >
        Tetris
      </div>
      <div
        className="w-52 border border-gray-400 rounded-2xl h-52 
                    flex items-center justify-center
                    text-4xl hover:cursor-pointer"
        onClick={clickSnake}
      >
        Snake
      </div>
    </div>
  );
}
