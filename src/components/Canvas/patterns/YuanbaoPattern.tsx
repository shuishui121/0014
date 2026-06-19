interface YuanbaoPatternProps {
  color: string;
  size?: number;
}

export default function YuanbaoPattern({ color, size = 60 }: YuanbaoPatternProps) {
  return (
    <svg
      viewBox="0 0 120 80"
      width={size}
      height={size * 0.67}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="yuanbaoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE55C" />
          <stop offset="50%" stopColor={color} />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
        <linearGradient id="yuanbaoTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF8DC" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      
      <path
        d="M15 55 
           Q15 45 25 42 L30 42 
           Q32 35 38 30 
           Q50 22 60 20 
           Q70 22 82 30 
           Q88 35 90 42 L95 42 
           Q105 45 105 55 
           Q105 68 90 70 L30 70 
           Q15 68 15 55 Z"
        fill="url(#yuanbaoGrad)"
        stroke="#8B4513"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      
      <path
        d="M30 42 
           Q32 35 38 30 
           Q50 22 60 20 
           Q70 22 82 30 
           Q88 35 90 42"
        fill="url(#yuanbaoTop)"
        stroke="#B8860B"
        strokeWidth="1.5"
      />
      
      <path
        d="M25 50 L95 50"
        stroke="#8B4513"
        strokeWidth="1.5"
      />
      
      <ellipse
        cx="60"
        cy="52"
        rx="20"
        ry="6"
        fill="#FFD700"
        opacity="0.4"
      />
      
      <ellipse
        cx="50"
        cy="35"
        rx="6"
        ry="3"
        fill="#FFFFFF"
        opacity="0.5"
      />
    </svg>
  );
}
