interface BatPatternProps {
  color: string;
  size?: number;
}

export default function BatPattern({ color, size = 60 }: BatPatternProps) {
  return (
    <svg
      viewBox="0 0 100 60"
      width={size}
      height={size * 0.6}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M50 30 
           Q30 20 10 25 
           Q5 30 8 40 
           Q15 38 20 42 
           Q18 48 25 50 
           Q35 48 40 42 
           Q45 45 50 40 
           Q55 45 60 42 
           Q65 48 75 50 
           Q82 48 80 42 
           Q85 38 92 40 
           Q95 30 90 25 
           Q70 20 50 30 Z"
        fill={color}
        stroke="#8B0000"
        strokeWidth="1.5"
      />
      <ellipse cx="43" cy="32" rx="3" ry="4" fill="#FFFFFF" />
      <ellipse cx="57" cy="32" rx="3" ry="4" fill="#FFFFFF" />
      <circle cx="43" cy="32" r="1.5" fill="#1A1A1A" />
      <circle cx="57" cy="32" r="1.5" fill="#1A1A1A" />
      <path
        d="M47 42 Q50 46 53 42"
        fill="none"
        stroke="#8B0000"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 30 Q30 28 40 32"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M60 32 Q70 28 80 30"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1"
        opacity="0.5"
      />
    </svg>
  );
}
