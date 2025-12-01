'use client';
import { useEffect, useRef, useState } from 'react';
import { box_size, getRandomInt, half_grid_size } from '../index/utils';
import { coordinate, snakeDirection, snakeObjType } from '../index/types';
import { ArrowUp } from 'lucide-react';
import next from 'next';
import { ArrowButton } from './buttons';

export default function Snake2() {
  const [grid, setGrid] = useState<number[][]>(
    Array.from({ length: box_size }, () => Array(box_size).fill(0))
  );
  const [positions, setPositions] = useState<snakeObjType>({
    position: [half_grid_size, half_grid_size],
  });
  const [location, setlocation] = useState<coordinate[]>([
    {
      x: half_grid_size,
      y: half_grid_size,
    },
    // {
    //   x: half_grid_size + 3,
    //   y: half_grid_size,
    // },
    // {
    //   x: half_grid_size + 2,
    //   y: half_grid_size,
    // },
    // {
    //   x: half_grid_size + 1,
    //   y: half_grid_size,
    // },
    // {
    //   x: half_grid_size,
    //   y: half_grid_size,
    // },
    // {
    //   x: half_grid_size - 1,
    //   y: half_grid_size,
    // },
    // {
    //   x: half_grid_size - 2,
    //   y: half_grid_size,
    // },
    // {
    //   x: half_grid_size - 3,
    //   y: half_grid_size,
    // },
    // {
    //   x: half_grid_size - 4,
    //   y: half_grid_size,
    // },
  ]);
  const locationRef = useRef<coordinate[]>(location);
  const [preyLocation, setPreyLocation] = useState<coordinate>({
    x: getRandomInt(0, box_size),
    y: getRandomInt(0, box_size),
  });
  const [newPrey, setNewPrey] = useState(false);
  const nextLocation = useRef<coordinate>({
    x: location[0].x + 1,
    y: location[0].y,
  });
  const [direction, setDirection] = useState<snakeDirection>('Right');
  const directionRef = useRef(direction);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const [delay, setDelay] = useState(400);
  const [debugTime, setDebugTime] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [msg1, setMsg1] = useState('');
  const [msg2, setMsg2] = useState('');
  const [points, setPoints] = useState(0);

  const setSnakeNextHead = () => {
    const tempDirection = directionRef.current;
    if (location.length) {
      const head = {
        x: location[0].x,
        y: location[0].y,
      };
      if (tempDirection === 'Left') {
        head.x = head.x === 0 ? box_size - 1 : head.x - 1;
      } else if (tempDirection === 'Right') {
        head.x = (head.x + 1) % box_size;
      } else if (tempDirection === 'Up') {
        head.y = head.y === 0 ? box_size - 1 : head.y - 1;
      } else if (tempDirection === 'Down') {
        head.y = (head.y + 1) % box_size;
      }
      nextLocation.current = head;
      if (
        nextLocation.current.x === preyLocation.x &&
        nextLocation.current.y === preyLocation.y
      ) {
        setlocation((prev) => [nextLocation.current, ...prev]);
        setNewPrey((prev) => !prev);
        setPoints((prev) => prev + 5);
      }
      setMsg1(
        `next location: (${nextLocation.current.x},${nextLocation.current.y})`
      );
      setMsg2(`prey Location: (${preyLocation.x},${preyLocation.y})`);
    }
  };

  useEffect(() => {
    directionRef.current = direction;
    setSnakeNextHead();
  }, [direction]);

  useEffect(() => {
    const tempPrey = {
      x: getRandomInt(0, box_size),
      y: getRandomInt(0, box_size),
    };
    if (tempPrey.x === location[0].x && tempPrey.y === location[0].y) {
      tempPrey.x = (tempPrey.x + 1) % box_size;
    }
    setPreyLocation(tempPrey);
  }, [newPrey]);

  const checkSnakeEatSelf = () => {
    const [, ...snakebodyOnly] = location;
    if (
      snakebodyOnly.some(
        (body) => body.x === location[0].x && body.y === location[0].y
      )
    ) {
      setIsRunning(false);
      setGameOver(true);
    }
  };

  useEffect(() => {
    setSnakeNextHead();
    locationRef.current = location;
    //console.table(preyLocation);
    // check if snake eats itself;
    checkSnakeEatSelf();
  }, [location]);

  const moveSnake = () => {
    const tempDirection = directionRef.current;
    const tempLocation = locationRef.current;

    //console.log(`move direction: ${direction}`);
    if (tempDirection === 'Right') {
      setlocation((prev) =>
        prev.map((item, index) => {
          if (index > 0) {
            return tempLocation[index - 1];
            // return {
            //   ...item,
            //   x: l[index - 1].x,
            //   y: l[index - 1].y,
            // };
          }
          return {
            ...item,
            x: (item.x + 1) % box_size,
          };
        })
      );
    } else if (tempDirection === 'Left') {
      setlocation((prev) =>
        prev.map((item, index) => {
          if (index > 0) {
            return tempLocation[index - 1];
          }

          let newX = item.x - 1;
          if (newX < 0) newX = box_size - 1;
          return { ...item, x: newX };
        })
      );
    } else if (tempDirection === 'Down') {
      setlocation((prev) =>
        prev.map((item, index) => {
          if (index > 0) {
            return tempLocation[index - 1];
          }
          return {
            ...item,
            y: (item.y + 1) % box_size,
          };
        })
      );
    } else if (tempDirection === 'Up') {
      setlocation((prev) =>
        prev.map((item, index) => {
          if (index > 0) {
            return tempLocation[index - 1];
          }

          let newY = item.y - 1;
          if (newY < 0) newY = box_size - 1;
          return { ...item, y: newY };
        })
      );
    }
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
    setlocation([
      {
        x: half_grid_size,
        y: half_grid_size,
      },
    ]);
    setGameOver(false);
    setDelay(400);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowUp') {
      if (direction !== 'Down') {
        console.log(`change direction UP`);
        setDirection('Up');
      }
    } else if (event.key === 'ArrowDown') {
      if (direction !== 'Up') {
        console.log(`change direction DOWN`);
        setDirection('Down');
      }
    } else if (event.key === 'ArrowLeft') {
      if (direction !== 'Right') {
        console.log(`change direction LEFT`);
        setDirection('Left');
      }
    } else if (event.key === 'ArrowRight') {
      if (direction !== 'Left') {
        console.log(`change direction: RIGHT`);
        setDirection('Right');
      }
    }
  };

  return (
    <div
      className="flex flex-col items-center"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <h1 className="text-5xl">Feed the snake</h1>
      <div>
        <h2 className="font-bold text-3xl">Points: {points}</h2>
      </div>
      <div className="border-2 border-black">
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="flex">
            {row.map((col, colIndex) => {
              if (colIndex === preyLocation.x && rowIndex === preyLocation.y) {
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`w-4 h-4 lg:w-5 lg:h-5 bg-yellow-300 border border-black `}
                  ></div>
                );
              } else {
                if (
                  location.some(
                    (item) => item.x === colIndex && item.y === rowIndex
                  )
                ) {
                  return (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className={`w-4 h-4 lg:w-5 lg:h-5 bg-green-400 border border-black  text-white`}
                    ></div>
                  );
                }
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`w-4 h-4 lg:w-5 lg:h-5 bg-gray-800 border border-black  text-white`}
                  ></div>
                );
              }
            })}
          </div>
        ))}
      </div>
      <p>Time: {debugTime}</p>
      <p>
        {/* (x,y) = ({positions.position[0]},{positions.position[1]}) */}
        {msg1}
      </p>
      <p>{msg2}</p>
      <div className="lg:hidden mt-5 h-[180px] w-[180px] p-2 mx-auto rounded-full border-2 border-black flex flex-col items-center justify-between">
        <ArrowButton btnType="TOP" isActive={true} clickHandle={() => {}} />
        <div className="w-full flex justify-between">
          <ArrowButton btnType="LEFT" isActive={true} clickHandle={() => {}} />
          <ArrowButton btnType="RIGHT" isActive={true} clickHandle={() => {}} />
        </div>

        <ArrowButton btnType="BOTTOM" isActive={true} clickHandle={() => {}} />
      </div>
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
      {gameOver ? (
        <div>
          <h1 className="text-red-700 text-3xl font-bold">Game over</h1>
        </div>
      ) : null}
    </div>
  );
}
