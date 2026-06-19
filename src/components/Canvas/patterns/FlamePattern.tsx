interface FlamePatternProps {
  color: string;
  size?: number;
}

export default function FlamePattern({ color, size = 60 }: FlamePatternProps) {
  return (
    <svg
      viewBox="0 0 80 100"
      width={size * 0.8}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="flameOuter" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#8B0000" />
          <stop offset="40%" stopColor="#FF4500" />
          <stop offset="70%" stopColor={color} />
          <stop offset="100%" stopColor="#FFD700" />
        </linearGradient>
        <linearGradient id="flameMiddle" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FF4500" />
          <stop offset="50%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#FFD700" />
        </linearGradient>
        <linearGradient id="flameInner" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FFA500" />
          <stop offset="50%" stopColor="#FFFF00" />
          <stop offset="100%" stopColor="#FFFFE0" />
        </linearGradient>
      </defs>
      
      <path
        d="M40 8 
           Q55 18 52 32 
           Q65 28 68 45 
           Q72 60 62 78 
           Q52 92 40 95 
           Q28 92 18 78 
           Q8 60 12 45 
           Q15 28 28 32 
           Q25 18 40 8 Z"
        fill="url(#flameOuter)"
        stroke="#8B0000"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      
      <path
        d="M40 22 
           Q50 30 48 42 
           Q58 40 60 52 
           Q62 65 55 76 
           Q48 85 40 87 
           Q32 85 25 76 
           Q18 65 20 52 
           Q22 40 32 42 
           Q30 30 40 22 Z"
        fill="url(#flameMiddle)"
        opacity="0.85"
      />
      
      <path
        d="M40 35 
           Q46 42 45 52 
           Q52 50 53 60 
           Q55 70 50 77 
           Q45 82 40 83 
           Q35 82 30 77 
           Q25 70 27 60 
           Q28 50 35 52 
           Q34 42 40 35 Z"
        fill="url(#flameInner)"
        opacity="0.75"
      />
      
      <path
        d="M40 50 
           Q43 55 42 62 
           Q46 61 47 67 
           Q48 72 45 76 
           Q42 79 40 80 
           Q38 79 35 76 
           Q32 72 33 67 
           Q34 61 38 62 
           Q37 55 40 50 Z"
        fill="#FFFFFF"
        opacity="0.4"
      />
      
      <g opacity="0.3">
        <path d="M35 30 L38 25 L42 28 L45 22" stroke="#FFD700" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M48 35 L52 30 L55 34 L58 28" stroke="#FFD700" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
