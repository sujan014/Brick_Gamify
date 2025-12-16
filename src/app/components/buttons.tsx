import clsx from 'clsx';
import { RotateCw } from 'lucide-react';

type buttonProps = {
  btnType: 'LEFT' | 'RIGHT' | 'BOTTOM' | 'TOP';
  isActive: boolean;
  clickHandle: () => void;
};
export const ArrowButton = ({
  btnType,
  isActive,
  clickHandle,
}: buttonProps) => {
  const base = '50px';
  const sides = '25px';
  if (btnType === 'LEFT') {
    return (
      <button
        className={clsx(
          'w-0 h-0 border-t-[25px] border-t-transparent border-b-[25px] border-b-transparent border-r-[50px]',
          isActive ? 'border-r-red-500' : 'border-r-gray-500'
        )}
        onClick={clickHandle}
        disabled={!isActive}
      ></button>
    );
  }
  if (btnType === 'RIGHT') {
    return (
      <button
        className={clsx(
          'w-0 h-0 border-t-[25px] border-t-transparent border-b-[25px] border-b-transparent border-l-[50px] ',
          isActive ? 'border-l-red-500' : 'border-l-gray-500'
        )}
        onClick={clickHandle}
        disabled={!isActive}
      ></button>
    );
  }
  if (btnType === 'TOP') {
    return (
      <button
        className={clsx(
          'w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-b-[50px] ',
          isActive ? 'border-b-red-500' : 'border-b-gray-500'
        )}
        onClick={clickHandle}
        disabled={!isActive}
      ></button>
    );
  }
  if (btnType === 'BOTTOM') {
    return (
      <button
        className={clsx(
          'w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-t-[50px] ',
          isActive ? 'border-t-red-500' : 'border-t-gray-500'
        )}
        onClick={clickHandle}
        disabled={!isActive}
      ></button>
    );
  }
};

type RestartBtnProps = {
  loading: boolean;
  rst_callback: () => void;
};
export const RestartButton = ({
  loading,
  rst_callback: callback,
}: RestartBtnProps) => {
  return (
    <button
      className="w-36 m-2 bg-blue-700 text-white p-3 rounded-4xl"
      onClick={callback}
    >
      {loading ? (
        <>
          Restarting <RotateCw className="inline-block mx-2 animate-spin" />
        </>
      ) : (
        <>Restart</>
      )}
    </button>
  );
};
