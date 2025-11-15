import React from "react";

interface NeonCircleProps {
  imageSrc: string;
  size?: number; // pixelben
  thickness?: number; // körvonal vastagsága
}

export default function NeonCircle({ imageSrc, size = 300, thickness = 3 }: NeonCircleProps) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Vékony, színátmenetes forgó körív neon árnyékkal */}
      <svg
        className="absolute w-full h-full animate-spin-slow"
        viewBox="0 0 100 100"
        style={{ filter: "drop-shadow(0 0 20px rgba(0,238,255,0.7)) drop-shadow(0 0 5px rgba(255,255,255,0.5))" }}
      >
        <circle
          cx="50"
          cy="50"
          r={40 - thickness / 2}
          fill="none"
          stroke="url(#neonGradient)"
          strokeWidth={thickness}
        />
        <defs>
          <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="50%" stopColor="rgba(0,238,255,0.9)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.9)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Cipő kép */}
      <img
        src={imageSrc}
        alt="Cipő"
        className="relative w-3/4 h-3/4 object-contain"
      />
    </div>
  );
}
