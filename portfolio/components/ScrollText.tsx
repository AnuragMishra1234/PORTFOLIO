"use client";

import { motion, useTransform, MotionValue } from "framer-motion";

interface Beat {
  at: number; // 0 to 1
  label: string;
  sub: string;
  align: "left" | "right" | "center";
}

interface ScrollTextProps {
  progress: MotionValue<number>;
  beats: Beat[];
}

function TextBeat({ progress, beat }: { progress: MotionValue<number>; beat: Beat }) {
  // Define the range for this specific beat to animate in and out
  // Clamped to [0,1] to satisfy Web Animations API
  const startIn = Math.max(0, beat.at - 0.05);
  const endIn = Math.min(1, Math.max(startIn + 0.001, beat.at));
  const startOut = Math.min(1, Math.max(endIn + 0.001, beat.at + 0.05));
  const endOut = Math.min(1, Math.max(startOut + 0.001, beat.at + 0.1));

  // We map the progress to opacity: 0 -> 1 -> 1 -> 0
  const opacity = useTransform(
    progress,
    [startIn, endIn, startOut, endOut],
    [0, 1, 1, 0]
  );

  // We map the progress to y: 12 -> 0 -> 0 -> -12
  const y = useTransform(
    progress,
    [startIn, endIn, startOut, endOut],
    [12, 0, 0, -12]
  );

  // Determine alignment classes based on breakpoints
  const getAlignmentClasses = () => {
    // Mobile: always center with padding
    let classes = "flex flex-col pointer-events-none z-20 items-center text-center px-4 sm:px-6";
    
    // Desktop: respect left/center/right alignment
    if (beat.align === "left") {
      classes += " md:items-start md:text-left md:left-6 lg:left-16 md:w-1/3";
    } else if (beat.align === "right") {
      classes += " md:items-end md:text-right md:right-6 lg:right-16 md:w-1/3";
    } else {
      classes += " md:left-1/2 md:-translate-x-1/2";
    }
    
    return classes;
  };

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute top-1/2 -translate-y-1/2 w-full sm:w-auto ${getAlignmentClasses()}`}
    >
      <h2 className="text-[clamp(32px,6vw,80px)] leading-tight font-extralight tracking-tighter text-white break-words">
        {beat.label}
      </h2>
      <p className="text-[#888] font-light mt-2 sm:mt-4 text-base sm:text-lg md:text-xl tracking-wide break-words max-w-full">
        {beat.sub}
      </p>
    </motion.div>
  );
}

export default function ScrollText({ progress, beats }: ScrollTextProps) {
  return (
    <>
      {beats.map((beat, i) => (
        <TextBeat key={i} progress={progress} beat={beat} />
      ))}
    </>
  );
}
