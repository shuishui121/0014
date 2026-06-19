interface FlamePatternProps {
  color: string;
  size?: number;
}

export default function FlamePattern({ color, size = 60 }: FlamePatternProps) {
  return (
    <svg
      viewBox="0 0 60 80"
      width={size * 0.75}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FF4500" />
          <stop offset="50%" stopColor={color} />
          <stop offset="100%" stopColor="#FFD700" />
        </linearGradient>
      </defs>
      <path
        d="M30 5 
           Q45 20 40 35 
           Q50 30 52 50 
           Q55 65 45 75 
           Q35 80 30 78 
           Q25 80 15 75 
           Q5 65 8 50 
           Q10 30 20 35 
           Q15 20 30 5 Z"
        fill="url(#flameGrad)"
        stroke="#FF4500"
        strokeWidth="1"
      />
      <path
        d="M30 25 
           Q38 35 35 48 
           Q42 45 43 58 
           Q45 68 38 72 
           Q30 75 30 72 
           Q30 75 22 72 
           Q15 68 17 58 
           Q18 45 25 48 
           Q22 35 30 25 Z"
        fill="#FFFF00"
        opacity="0.5"
      />
    </svg>
  );
}
