'use client';
import { useEffect, useRef, useState } from 'react';
import { box_size, half_grid_size } from '../index/utils';
import { snakeObjType } from '../index/types';
import { ArrowUp } from 'lucide-react';

export default function Snake() {
  const [grid, setGrid] = useState<number[][]>(
    Array.from({ length: box_size }, () => Array(box_size).fill(0))
  );
  const [positions, setPositions] = useState<snakeObjType>({
    position: [half_grid_size, half_grid_size],
  });

  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const [delay, setDelay] = useState(1000);
  const [debugTime, setDebugTime] = useState(0);

  const moveSnake = () => {
    setPositions((prev) => ({
      ...prev,
      position: [
        (prev.position[0] + 1) % box_size,
        (prev.position[1] + 1) % box_size,
      ],
    }));
  };

  // timer Effect
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setDebugTime((prev) => prev + 1);
        moveSnake();
      }, delay);
    } else {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleRunning = (state: boolean) => {
    setIsRunning(state);
  };
  const handleReset = () => {
    setIsRunning(false);
    setPositions({
      position: [half_grid_size, half_grid_size],
    });
    setDelay(0);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowUp') {
      if (positions.position[0] <= 0) {
        setPositions((prev) => ({
          ...prev,
          position: [box_size - 1, prev.position[1]],
        }));
      } else {
        setPositions((prev) => ({
          ...prev,
          position: [prev.position[0] - 1, prev.position[1]],
        }));
      }
    } else if (event.key === 'ArrowDown') {
      setPositions((prev) => ({
        ...prev,
        position: [(prev.position[0] + 1) % box_size, prev.position[1]],
      }));
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-5xl">This page is under construction</h1>
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="border-2 border-black"
      >
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="flex">
            {row.map((col, colIndex) => {
              if (
                rowIndex === positions.position[1] &&
                colIndex === positions.position[0]
              ) {
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`w-4 h-4 lg:w-5 lg:h-5 bg-blue-800 border border-black  text-white`}
                  ></div>
                );
              }
              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`w-4 h-4 lg:w-5 lg:h-5 bg-green-400 border border-black  text-white`}
                ></div>
              );
            })}
          </div>
        ))}
      </div>
      <p>Time: {debugTime}</p>
      <p>
        (x,y) = ({positions.position[0]},{positions.position[1]})
      </p>
      <div className="m-1 flex gap-x-2">
        <button
          className="w-24 h-10 bg-blue-600 text-white font-semibold rounded-md"
          onClick={() => handleRunning(true)}
        >
          Start
        </button>
        <button
          className="w-24 h-10 bg-blue-600 text-white font-semibold rounded-md"
          onClick={() => handleRunning(false)}
        >
          Stop
        </button>
        <button
          className="w-24 h-10 bg-blue-600 text-white font-semibold rounded-md"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
