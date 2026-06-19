interface TaijiPatternProps {
  color?: string;
  size?: number;
}

export default function TaijiPattern({ size = 60 }: TaijiPatternProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="whiteGrad" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E8E8E8" />
        </radialGradient>
        <radialGradient id="blackGrad" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#3A3A3A" />
          <stop offset="100%" stopColor="#0A0A0A" />
        </radialGradient>
      </defs>
      
      <circle cx="50" cy="50" r="48" fill="url(#whiteGrad)" stroke="#1A1A1A" strokeWidth="2.5" />
      
      <path
        d="M50 2 
           A48 48 0 0 1 50 98 
           A24 24 0 0 1 50 50 
           A24 24 0 0 0 50 2 Z"
        fill="url(#blackGrad)"
      />
      
      <path
        d="M50 2 
           A48 48 0 0 0 50 98"
        fill="none"
        stroke="#1A1A1A"
        strokeWidth="2"
      />
      
      <circle cx="50" cy="26" r="10" fill="url(#whiteGrad)" />
      <circle cx="50" cy="26" r="4" fill="#0A0A0A" />
      
      <circle cx="50" cy="74" r="10" fill="url(#blackGrad)" />
      <circle cx="50" cy="74" r="4" fill="#FFFFFF" />
      
      <circle cx="48" cy="24" r="2" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}
