'use client';
import {
  box_size,
  getRandomInt,
  half_grid_size,
  medium_grid,
  next_obj_grid_size,
  small_grid,
} from '@/app/index/utils';
import { useEffect, useRef, useState } from 'react';
import { clearInterval } from 'timers';
import { tetris_objects } from './tetrisObjects';
import { ArrowButton, RestartButton } from './buttons';
import { tetrisObjType } from '../index/types';
import { RotateCw } from 'lucide-react';

type position = {
  row: number;
  col: number;
};

export default function Tetris() {
  const [top, setTop] = useState(0);
  const [left, setLeft] = useState(0);
  const [second, setSecond] = useState(1);
  const [startPosition, setStartPosition] = useState<position[]>([]);
  const startPositionRef = useRef<position[]>(startPosition);
  const [objProps, setObjProps] = useState({
    height: 1,
    length: 5,
  });
  const [positionChanged, setPositionChanged] = useState(false);
  const [positionMsg, setPositionMsg] = useState('');
  const [isRunning, setIsRunning] = useState(true);
  const childRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState(0);
  const [length, setLength] = useState(0);
  const [msg, setMsg] = useState(`top: ${top}, left: ${left}`);
  const [lookup, setLookup] = useState<number[][]>(
    Array.from({ length: box_size }, () => Array(box_size).fill(0))
  );
  const [spawn, setSpawn] = useState(true);
  const [rowEffect, setRowEffect] = useState(false);
  const [myPoints, setMyPoints] = useState<number>(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStart, setGameStart] = useState(false);
  const [loading, setLoading] = useState(false);
  const [nextObj, setNextObj] = useState<tetrisObjType>({
    id: getRandomInt(0, tetris_objects.length),
    height: 1,
    length: 1,
    position: [[0, 0]],
  });
  const [nextObjGrid, setNextObjGrid] = useState<number[][]>(
    Array.from({ length: next_obj_grid_size }, () =>
      Array(next_obj_grid_size).fill(0)
    )
  );

  useEffect(() => {
    setLookup((prev) => prev.map((row) => row.map(() => 0)));
    setMyPoints(0);
    setSpawn(true);
  }, [gameStart]);

  useEffect(() => {
    if (gameOver) {
      setIsRunning(false);
    } else {
      setIsRunning(true);
      setGameStart((prev) => !prev);
    }
  }, [gameOver]);

  useEffect(() => {
    console.log('new spawned');

    //const newObjId = tetris_objects[getRandomInt(0, tetris_objects.length)];
    const newObjId = tetris_objects[nextObj.id];
    console.table(`newObjId: ${JSON.parse(JSON.stringify(newObjId))}`);

    setObjProps({ height: newObjId.height, length: newObjId.length });

    const top = 0;
    const left = half_grid_size - Math.trunc(objProps.length / 2);
    //console.log(`top: ${top}, left: ${left}`);
    setTop(top);
    setLeft(left);

    const length = objProps.length;
    const height = objProps.height;
    const tpos: position[] = [];
    for (let count = 0; count < newObjId.position.length; count++) {
      tpos.push({
        row: newObjId.position[count][0] + top,
        col: newObjId.position[count][1] + left,
      });
    }
    setStartPosition(tpos);

    //--------- Get Next Object ---------
    const tnextObjId = getRandomInt(0, tetris_objects.length);
    console.table(tnextObjId);
    let tobj = tetris_objects.find((obj) => obj.id === tnextObjId);
    if (tobj == null) {
      tobj = tetris_objects[1];
    }
    console.log(`next obj Id:`);
    console.table(tobj);
    setNextObj(tobj);
    //--------- End Next Object ---------
  }, [spawn]);

  // useEffect(() => {
  //   console.log('lookup');
  //   console.log(lookup);
  // }, [lookup]);

  useEffect(() => {
    if (childRef.current) {
      const h = childRef.current.getBoundingClientRect().height;
      const w = childRef.current.getBoundingClientRect().width;
      console.log(`height = ${h}, width=${w}`);
      setHeight(h);
      setLength(w);
    }
  }, []);

  useEffect(() => {
    const toprow = top / box_size;
    setMsg(`top: ${top}, left: ${left}, Spawn: ${spawn}`);
  }, [top, left, spawn]);

  useEffect(() => {
    let str = '';
    startPosition.forEach((item) => {
      str = str + `(${item.row},${item.col}), `;
    });
    setPositionMsg(str);
  }, [startPosition]);

  useEffect(() => {
    const row_to_delete: number[] = [];
    //console.log('Checking rows to delete');
    const timer = setTimeout(() => {
      // check row full over here
      let tlookup = structuredClone(lookup);
      for (let row = 0; row < box_size; row++) {
        let row_flag = true;
        for (let col = 0; col < box_size; col++) {
          if (tlookup[row][col] === 0) {
            row_flag = false;
          }
        }
        if (row_flag) {
          row_to_delete.push(row);
        }
      }

      // DELETE FILLED ROWS FROM HERE
      const filtered_array: number[][] = tlookup.filter(
        (row, index) => !row_to_delete.includes(index)
      );
      const rows_to_add = box_size - filtered_array.length;
      if (rows_to_add > 0) {
        const fresh_row: number[] = Array.from({ length: box_size }, () => 0);
        for (let count = 1; count <= rows_to_add; count++) {
          filtered_array.unshift(fresh_row);
        }
      }
      setLookup(filtered_array);
      setMyPoints((prev) => prev + row_to_delete.length * 2);
    }, 500); // 2-second delay

    // Cleanup function to clear the timeout if the component unmounts
    return () => clearTimeout(timer);
  }, [rowEffect]);

  const checkYLimit = () => {
    const ret = false;

    for (let x = 0; x < startPosition.length; x++) {
      if (startPosition[x].row === 24) {
        console.log('Floor hit');
        return true;
      }
      if (lookup[startPosition[x].row + 1][startPosition[x].col] === 1) {
        console.log('Bottom hit');
        return true;
      }
    }
    return ret;
  };

  const checkGameOver = () => {
    console.log('Checking Game Over');
    let ret = false;
    ret = startPosition.some((item) => {
      if (item.row === 0) {
        console.log('TOP REACHED GAME OVER');
        return true;
      }
    });
    // const tpos: position[] = structuredClone(startPositionRef.current);
    // for (let x = 0; x < startPosition.length; x++) {
    //   if (tpos[x].row === 0) {
    //     //console.log('Game over');
    //     return true;
    //   }
    // }
    return ret;
  };

  const checkXLimit = (tpos: position[], direction: string = 'Right') => {
    const ret = false;
    if (direction === 'Right') {
      // check before moving Right
      for (let x = 0; x < startPosition.length; x++) {
        if (startPosition[x].col >= box_size - 1) {
          return true;
        }
        if (lookup[tpos[x].row][startPosition[x].col + 1] === 1) {
          console.log('Right blocked');
          return true;
        }
      }
    } else {
      // check before moving Left
      for (let x = 0; x < startPosition.length; x++) {
        if (startPosition[x].col <= 0) {
          return true;
        }
        if (lookup[tpos[x].row][startPosition[x].col - 1] === 1) {
          console.log('Left blocked');
          return true;
        }
      }
    }
    return ret;
  };

  useEffect(() => {
    startPositionRef.current = structuredClone(startPosition);
  }, [positionChanged]);

  const [checkAfterMove, setCheckAfterMove] = useState(false);

  useEffect(() => {
    if (checkAfterMove) {
      if (checkYLimit()) {
        console.log('Debug 3');
        // check if game is over when Y limit is reached
        const gameOverFlag = checkGameOver();

        if (gameOverFlag) {
          setIsRunning(false);
          setGameOver(true);
        } else {
          // when limit reached, make the lookup array 1 here.
          // const tlookUp = structuredClone(lookup);
          // for (let i = 0; i < startPosition.length; i++) {
          //   tlookUp[tpos[i].row][tpos[i].col] = 1;
          // }
          // setLookup(tlookUp);

          setLookup((prev) => {
            const next = structuredClone(prev); // deep clone previous state

            for (let i = 0; i < startPosition.length; i++) {
              next[startPosition[i].row][startPosition[i].col] = 1;
            }

            return next; // return the new lookup state
          });

          setRowEffect((prev) => !prev);
          setSpawn((prev) => !prev);
        }
      }
      setCheckAfterMove(false);
    }
  }, [checkAfterMove]);

  const moveDown = () => {
    console.log('Debug 1');
    if (gameOver) return;

    //const tpos: position[] = structuredClone(startPositionRef.current);
    console.info('Checking Y limit 1');
    if (!checkYLimit()) {
      console.log('Debug 2');

      setStartPosition((prev) =>
        prev.map((item) => {
          return {
            ...item,
            row: item.row + 1,
          };
        })
      );
      console.info('Checking Y limit 2');
      setCheckAfterMove(true);
      setPositionChanged((prev) => !prev);
    } else {
      console.log('Debug 4');
      const gameOverFlag = checkGameOver();

      if (gameOverFlag) {
        setGameOver(true);
      } else {
        // when limit reached, make the lookup array 1 here.
        const tpos: position[] = structuredClone(startPositionRef.current);
        const tlookUp = structuredClone(lookup);
        for (let i = 0; i < startPosition.length; i++) {
          tlookUp[tpos[i].row][tpos[i].col] = 1;
        }
        setLookup(tlookUp);
        setRowEffect((prev) => !prev);
        setSpawn((prev) => !prev);
      }
    }
    console.log('Debug Over');
  };

  const moveLeft = () => {
    if (gameOver) return;

    const tpos: position[] = structuredClone(startPosition);

    setStartPosition(tpos);
    if (!checkXLimit(tpos, 'Left')) {
      // when x-limit is not reached, move one box right
      for (let y = 0; y < tpos.length; y++) {
        tpos[y].col = tpos[y].col - 1;
      }
      setStartPosition(tpos);
      setPositionChanged((prev) => !prev);
    }
  };
  const moveRight = () => {
    if (gameOver) return;

    const tpos: position[] = structuredClone(startPosition);

    setStartPosition(tpos);
    if (!checkXLimit(tpos, 'Right')) {
      // when x-limit is not reached, move one box right
      for (let y = 0; y < tpos.length; y++) {
        tpos[y].col = tpos[y].col + 1;
      }
      setStartPosition(tpos);
      setPositionChanged((prev) => !prev);
    }
  };
  const moveUp = () => {
    if (gameOver) return;
    return;
  };
  const intervalRef = useRef<number | null>(null);
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        moveDown();
        setSecond((prev) => {
          return prev + 1;
        });
        console.log(`second: ${second}s`);
      }, 1000);
    } else {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    }

    // cleanup on unmount
    return () => {
      console.log(`Clearing interval: ${intervalRef.current}`);
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    //console.log('KEY PRESS');

    if (event.key === 'ArrowUp') {
      moveUp();
    } else if (event.key === 'ArrowDown') {
      moveDown();
    } else if (event.key === 'ArrowLeft') {
      moveLeft();
    } else if (event.key === 'ArrowRight') {
      moveRight();
    }
  };

  const handleRestart = () => {
    // setLoading(true);
    // setTimeout(() => {
    //   setLoading(false);
    //   setGameStart((prev) => !prev);
    //   setGameOver(false);
    // }, 2000);

    setGameStart((prev) => !prev);
    setGameOver(false);
    setIsRunning(true);
  };
  const handleStart = () => {
    setIsRunning(true);
  };
  const handleStop = () => {
    setIsRunning(false);
  };
  const handleReset = () => {};
  return (
    <div className="pt-2 lg:pt-5 min-h-screen items-center justify-center font-sans dark:bg-black">
      <div className="flex flex-col lg:grid grid-cols-3">
        <div className="flex flex-col mx-auto">
          <h1 className="text-3xl text-center font-bold text-cyan-900">
            Tetris
          </h1>
          <div className="flex lg:flex-col">
            <p className="text-2xl p-2 text-blue-700 font-semibold">
              My points: {myPoints}
            </p>
            <div>
              <p className="text-2xl p-2 text-blue-700 font-semibold">
                Next Item:
              </p>
              <div className="flex flex-col">
                {nextObjGrid.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex mx-auto">
                    {row.map((col, colIndex) => {
                      let render = false;
                      nextObj.position.forEach((pos) => {
                        if (
                          Math.trunc(next_obj_grid_size / 2) -
                            Math.trunc(nextObj.height / 2) +
                            pos[0] ===
                            rowIndex &&
                          Math.trunc(next_obj_grid_size / 2) -
                            Math.trunc(nextObj.length / 2) +
                            pos[1] ===
                            colIndex
                        ) {
                          render = true;
                        }
                      });
                      if (render) {
                        return (
                          <div
                            key={`${rowIndex}-${colIndex}`}
                            className={`w-4 h-4 lg:w-5 lg:h-5 bg-gray-600 border border-black`}
                          ></div>
                        );
                      }
                      return (
                        <div
                          key={`${rowIndex}-${colIndex}`}
                          className={`w-4 h-4 lg:w-5 lg:h-5 `}
                        ></div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center border-2 border-black mx-auto">
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="border-2 border-black"
          >
            {/* Position: {positionMsg} */}
            {lookup.map((row, rowIndex) => (
              <div key={rowIndex} className="flex">
                {row.map((item, itemIndex) => {
                  let p = false;

                  startPosition.forEach((pos) => {
                    if (pos.row === rowIndex && pos.col === itemIndex) {
                      p = true;
                    }
                  });
                  if (p && item === 0) {
                    return (
                      <div
                        key={`${rowIndex}-${itemIndex}`}
                        className={`w-4 h-4 lg:w-5 lg:h-5 bg-green-400 border border-black  text-white`}
                      >
                        {item}
                      </div>
                    );
                  }
                  if (item === 1) {
                    return (
                      <div
                        key={`${rowIndex}-${itemIndex}`}
                        className={`w-4 h-4 lg:w-5 lg:h-5 bg-green-400 border border-black text-white`}
                      >
                        {item}
                      </div>
                    );
                  } else {
                    return (
                      <div
                        key={`${rowIndex}-${itemIndex}`}
                        className={`w-4 h-4 lg:w-5 lg:h-5 border border-black bg-gray-800`}
                      >
                        {item}
                      </div>
                    );
                  }
                })}
              </div>
            ))}
            {gameOver ? (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vh] flex flex-col justify-center items-center bg-white mx-auto rounded-2xl border">
                <h1 className="text-red-700 text-4xl">Game over</h1>
                <p className="text-red-700 text-2xl">
                  Total points: {String(myPoints).padStart(4, '0')}
                </p>
                <RestartButton loading={loading} rst_callback={handleRestart} />
              </div>
            ) : null}
          </div>
          <div className="lg:hidden mt-5 h-[180px] w-[180px] p-2 mx-auto rounded-full border-2 border-black flex flex-col items-center justify-between">
            <ArrowButton btnType="TOP" isActive={false} clickHandle={moveUp} />
            <div className="w-full flex justify-between">
              <ArrowButton
                btnType="LEFT"
                isActive={true}
                clickHandle={moveLeft}
              />
              <ArrowButton
                btnType="RIGHT"
                isActive={true}
                clickHandle={moveRight}
              />
            </div>

            <ArrowButton
              btnType="BOTTOM"
              isActive={true}
              clickHandle={moveDown}
            />
          </div>
          <div className="m-1 flex gap-x-2">
            <button
              className="w-24 h-10 bg-blue-600 text-white font-semibold rounded-md"
              onClick={handleStart}
            >
              Start
            </button>
            <button
              className="w-24 h-10 bg-blue-600 text-white font-semibold rounded-md"
              onClick={handleStop}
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
      </div>
    </div>
  );
}
