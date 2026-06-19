interface YuanbaoPatternProps {
  color: string;
  size?: number;
}

export default function YuanbaoPattern({ color, size = 60 }: YuanbaoPatternProps) {
  return (
    <svg
      viewBox="0 0 100 60"
      width={size}
      height={size * 0.6}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 45 Q10 35 20 35 L25 35 Q25 20 50 15 Q75 20 75 35 L80 35 Q90 35 90 45 Q90 55 80 55 L20 55 Q10 55 10 45 Z"
        fill={color}
        stroke="#8B4513"
        strokeWidth="2"
      />
      <path
        d="M25 35 Q25 20 50 15 Q75 20 75 35"
        fill="none"
        stroke="#DAA520"
        strokeWidth="2"
      />
      <ellipse
        cx="50"
        cy="38"
        rx="15"
        ry="8"
        fill="#FFD700"
        opacity="0.6"
      />
      <path
        d="M20 45 L80 45"
        stroke="#8B4513"
        strokeWidth="1.5"
      />
    </svg>
  );
}
