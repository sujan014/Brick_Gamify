'use client';

import { useEffect, useRef, useState } from 'react';

export default function TestTimer() {
  const [isRunning, setIsRunning] = useState(true);
  const [timerCaller, setTimerCaller] = useState(true);
  const [stopTimer, setStopTimer] = useState(false);
  const [time, setTime] = useState(0);
  const timeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // const handleCaller = () => {
  //   setTime((time) => time + 1);
  //   setTimerCaller((prev) => !prev);
  // };

  // useEffect(() => {
  //   if (!isRunning) return;

  //   const id = setTimeout(handleCaller, 1000);

  //   return () => clearTimeout(id);
  // }, [timerCaller, isRunning]);

  const timedFunction = () => {
    setTime((t) => t + 1);
    timeRef.current = setTimeout(timedFunction, 1000);
  };
  useEffect(() => {
    if (!isRunning) return;

    timeRef.current = setTimeout(timedFunction, 1000);

    return () => {
      if (timeRef.current) {
        clearTimeout(timeRef.current);
        timeRef.current = null;
      }
    };

    // const tick = () => {
    //   setTime((t) => t + 1);
    //   timeoutId = setTimeout(tick, 1000);
    // };
    // let timeoutId = setTimeout(tick, 1000);
    // return () => clearTimeout(timeoutId);
  }, [isRunning]);

  const handleTimer = () => {
    if (isRunning) {
      setIsRunning(false);
    } else {
      setIsRunning(true);
    }
    // if (stopTimer) {
    //   setStopTimer(false);
    //   setIsRunning(true);
    // } else {
    //   setStopTimer(true);
    //   setIsRunning(false);
    // }
  };

  return (
    <div>
      <div className="text-3xl text-red-900 text-center">{time}</div>
      <button onClick={handleTimer}>
        {isRunning ? 'Stop Timer' : 'Start Timer'}
      </button>
    </div>
  );
}
