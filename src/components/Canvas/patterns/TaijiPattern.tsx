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
      <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2" />
      <path
        d="M50 2 A48 48 0 0 1 50 98 A24 24 0 0 1 50 50 A24 24 0 0 0 50 2 Z"
        fill="#1A1A1A"
      />
      <circle cx="50" cy="26" r="8" fill="#FFFFFF" />
      <circle cx="50" cy="74" r="8" fill="#1A1A1A" />
    </svg>
  );
}
