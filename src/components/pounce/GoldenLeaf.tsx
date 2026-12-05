
// "use client";

// import { motion } from "framer-motion";

// interface CoffeeBeanProps {
//   captured?: boolean;
// }

// export default function CoffeeBean({ captured = false }: CoffeeBeanProps) {
//   return (
//     <motion.div
//       className="absolute bottom-3 left-2 z-10"
//       animate={
//         captured
//           ? { opacity: 0, scale: 0.92 }
//           : { y: [0, -2, 0] }
//       }
//       transition={
//         captured
//           ? { duration: 0.5 }
//           : { duration: 5, repeat: Infinity, ease: "easeInOut" }
//       }
//     >
//       <svg
//         viewBox="0 0 64 76"
//         width="35"
//         height="50"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//         aria-hidden="true"
//       >
//         {/* Natural coffee bean silhouette */}
//         <path
//           d="M32 5C18 5 8 19 8 37C8 55 18 70 32 70C46 70 56 55 56 37C56 19 46 5 32 5Z"
//           fill="#6B4935"
//           fillOpacity="0.94"
//           stroke="#49352B"
//           strokeWidth="1.1"
//         />

//         {/* Characteristic central crease */}
//         <path
//           d="M36 9C25 19 22 29 25 39C28 49 24 59 17 65"
//           stroke="#D0B49A"
//           strokeOpacity="0.8"
//           strokeWidth="1.5"
//           strokeLinecap="round"
//         />

//         {/* Subtle engraved surface details */}
//         <path
//           d="M17 22C20 18 24 15 28 14M13 34C15 29 18 26 21 24M43 18C46 22 48 27 49 31M39 58C42 54 45 49 46 44"
//           stroke="#B18A6D"
//           strokeOpacity="0.45"
//           strokeWidth="0.8"
//           strokeLinecap="round"
//         />
//       </svg>
//     </motion.div>
//   );
// }


// "use client";

// import { motion } from "framer-motion";

// interface ScentBlotterProps {
//   progress: number;
//   captured?: boolean;
// }

// export default function ScentBlotter({
//   progress,
//   captured = false,
// }: ScentBlotterProps) {
//   const clampedProgress = Math.min(Math.max(progress, 0), 1);

//   return (
//     <motion.div
//       className="absolute bottom-3 z-10"
//       animate={{
//         left: `calc(${clampedProgress * 100}% - 12px)`,
//         opacity: captured ? 0 : 1,
//       }}
//       transition={{
//         left: {
//           duration: 1.2,
//           ease: [0.22, 1, 0.36, 1],
//         },
//         opacity: {
//           duration: 0.6,
//         },
//       }}
//     >
//       <svg
//         // width="24"
//         // height="66"
//         width="24"
//         height="66"
//         viewBox="0 0 24 66"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//         aria-hidden="true"
//       >
//         {/* Irregular handmade deckle edge */}
//         <path
//           d="
//             M5 1.8
//             L8 2.4 L10 1.5 L13 2.2 L16 1.6
//             L19 2.8 L20.2 5 L19.5 8
//             L21 11 L20.2 15 L21.2 18
//             L20 22 L21 26 L20 30
//             L21.2 34 L20 38 L21 42
//             L20 46 L21.2 50 L20 54
//             L21 58 L19 61 L16 63
//             L13 62.4 L10 64 L7 62.8
//             L4 63.5 L2.5 60 L3.2 56
//             L2 52 L3 48 L2 44
//             L3.2 40 L2 36 L3 32
//             L2 28 L3 24 L2 20
//             L3.2 16 L2 12 L3 8
//             L2.5 5 Z
//           "
//           stroke="#A9957E"
//           strokeWidth="0.85"
//           strokeLinejoin="round"
//           fill="none"
//         />

//         {/* Fine cotton-paper fibres */}
//         <g
//           stroke="#A9957E"
//           strokeWidth="0.55"
//           strokeLinecap="round"
//           opacity="0.55"
//         >
//           <path d="M5 5 L7 4" />
//           <path d="M15 4 L18 5" />
//           <path d="M3 17 L4 19" />
//           <path d="M20 25 L22 26" />
//           <path d="M2 36 L4 35" />
//           <path d="M20 44 L22 45" />
//           <path d="M3 54 L5 55" />
//           <path d="M15 62 L18 61" />
//           <path d="M7 62 L9 63" />
//         </g>

//         {/* UH monogram placeholder */}
//         {/* <g
//           stroke="#6B4935"
//           strokeWidth="1.15"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           opacity="0.9"
//         >
//           <path d="M8 28 V35 C8 39 16 39 16 35 V28" />
//           <path d="M13 28 V35 C13 37 11 38 9.5 37" />
//         </g> */}

//         <image
//   href="/assets/ruhava-favicon-new-48px-2.png"
//   x="7"
//   y="27"
//   width="10"
//   height="12"
//   preserveAspectRatio="xMidYMid meet"
// />
//       </svg>
//     </motion.div>
//   );
// }



"use client";

import { motion } from "framer-motion";

interface SolidPerfumeBoxProps {
  progress: number;
  captured?: boolean;
}

export default function SolidPerfumeBox({
  progress,
  captured = false,
}: SolidPerfumeBoxProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 1);

  return (
    <motion.div
      className="absolute bottom-3 z-10"
      animate={{
        left: `calc(${clampedProgress * 100}% - 21px)`,
        opacity: captured ? 0 : 1,
      }}
      transition={{
        left: {
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        },
        opacity: {
          duration: 0.6,
        },
      }}
    >
      <svg
        width="34"
        height="44"
        viewBox="0 0 42 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top face */}
        <path
          d="M21 2 L39 11 L21 21 L3 11 Z"
          fill="none"
          stroke="#A9957E"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Left face */}
        <path
          d="M3 11 L21 21 L21 45 L3 35 Z"
          fill="none"
          stroke="#A9957E"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Right face */}
        <path
          d="M21 21 L39 11 L39 35 L21 45 Z"
          fill="none"
          stroke="#A9957E"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Subtle lid separation */}
        <path
          d="M3 11 L21 21 L39 11"
          stroke="#A9957E"
          strokeWidth="0.65"
          opacity="0.65"
        />

        {/* Temporary UH monogram */}
        {/* <text
          x="30"
          y="30"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="5.5"
          letterSpacing="0.4"
          fill="#6B4935"
          opacity="0.9"
        >
          UH
        </text> */}

        <image
  href="/assets/ruhava-favicon-new-48px-2.png"
   x="10"
  y="5"
  width="26"
  height="26"
  preserveAspectRatio="xMidYMid meet"
  transform="matrix(0.5 -0.25 0.5 0.25 0.5 12.5)"
/>

        {/* Subtle front-face detail */}
        <path
          d="M26 37 L34 32.5"
          stroke="#A9957E"
          strokeWidth="0.45"
          opacity="0.5"
        />
      </svg>
    </motion.div>
  );
}

