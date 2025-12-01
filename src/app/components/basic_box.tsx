import { forwardRef } from 'react';

type lengthProp = {
  l?: number;
  top: number;
  left: number;
};

const Bar = forwardRef<HTMLDivElement, lengthProp>(
  ({ l = 1, top, left }: lengthProp, ref) => {
    return (
      <div
        ref={ref}
        className={`relative inline-flex`}
        style={{
          top,
          left,
          paddingRight: '0px',
        }}
      >
        {/* width, height = 30 + 2 = 32 px */}
        {Array.from({ length: l }, (_, i) => (
          <div
            key={i}
            className="h-[30px] w-[30px] 
        ml-[2px] mt-[2px]
        bg-gray-600"
          ></div>
        ))}
      </div>
    );
  }
);

Bar.displayName = 'Bar';

const Pole = forwardRef<HTMLDivElement, lengthProp>(
  ({ l = 1, top, left }: lengthProp, ref) => {
    return (
      <div
        ref={ref}
        className={`relative inline-flex flex-col`}
        style={{
          top,
          left,
          paddingRight: '2px',
        }}
      >
        {Array.from({ length: l }, (_, i) => (
          <div
            key={i}
            className="h-[30px] w-[30px] 
            mt-[2px] ml-[2px]
            bg-gray-600"
          ></div>
        ))}
      </div>
    );
  }
);

Pole.displayName = 'Pole';

// function Pole({ l = 1, top, left }: lengthProp) {
//   return (
//     <div
//       className={`relative inline-flex flex-col`}
//       style={{
//         top,
//         left,
//         paddingRight: '2px',
//       }}
//     >
//       {Array.from({ length: l }, (_, i) => (
//         <div
//           key={i}
//           className="h-[30px] w-[30px]
//             mt-[2px] ml-[2px]
//             bg-gray-600"
//         ></div>
//       ))}
//     </div>
//   );
// }

export { Bar, Pole };
