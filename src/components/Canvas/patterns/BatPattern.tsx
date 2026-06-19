interface BatPatternProps {
  color: string;
  size?: number;
}

export default function BatPattern({ color, size = 60 }: BatPatternProps) {
  return (
    <svg
      viewBox="0 0 120 80"
      width={size * 1.5}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="batBodyGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
        <linearGradient id="batWingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} />
          <stop offset="50%" stopColor="#FF4444" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      
      <g>
        <path
          d="M60 35 
             Q40 25 20 28 
             Q10 30 5 40 
             Q8 45 15 43 
             Q12 50 22 52 
             Q30 50 28 45 
             Q40 48 50 42 
             Q55 44 60 40 
             Q65 44 70 42 
             Q80 48 92 45 
             Q90 50 98 52 
             Q108 50 105 43 
             Q112 45 115 40 
             Q110 30 100 28 
             Q80 25 60 35 Z"
          fill="url(#batWingGrad)"
          stroke="#8B0000"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        
        <path
          d="M60 28 
             Q48 32 45 42 
             Q48 50 55 55 
             Q58 56 60 55 
             Q62 56 65 55 
             Q72 50 75 42 
             Q72 32 60 28 Z"
          fill="url(#batBodyGrad)"
          stroke="#8B0000"
          strokeWidth="1.5"
        />
        
        <path
          d="M55 25 Q52 18 48 20 Q50 25 55 28 Z"
          fill="url(#batBodyGrad)"
          stroke="#8B0000"
          strokeWidth="1"
        />
        <path
          d="M65 25 Q68 18 72 20 Q70 25 65 28 Z"
          fill="url(#batBodyGrad)"
          stroke="#8B0000"
          strokeWidth="1"
        />
        
        <path
          d="M25 32 Q35 35 42 38"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.4"
          strokeLinecap="round"
        />
        <path
          d="M95 32 Q85 35 78 38"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.4"
          strokeLinecap="round"
        />
        
        <path
          d="M30 42 Q38 44 42 46"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity="0.3"
          strokeLinecap="round"
        />
        <path
          d="M90 42 Q82 44 78 46"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity="0.3"
          strokeLinecap="round"
        />
        
        <ellipse cx="54" cy="38" rx="4" ry="5" fill="#FFFFFF" />
        <ellipse cx="66" cy="38" rx="4" ry="5" fill="#FFFFFF" />
        <circle cx="54" cy="38" r="2" fill="#1A1A1A" />
        <circle cx="66" cy="38" r="2" fill="#1A1A1A" />
        <circle cx="53" cy="37" r="0.8" fill="#FFFFFF" />
        <circle cx="65" cy="37" r="0.8" fill="#FFFFFF" />
        
        <path
          d="M56 48 Q60 52 64 48"
          fill="none"
          stroke="#8B0000"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        <path
          d="M15 40 L20 42 M18 38 L22 41 M105 40 L100 42 M102 38 L98 41"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity="0.3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
