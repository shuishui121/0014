import type { RoleType } from '@/types/face';

interface FaceShapeProps {
  roleType: RoleType;
  fill: string;
}

export default function FaceShape({ roleType, fill }: FaceShapeProps) {
  const getFacePath = () => {
    switch (roleType) {
      case 'sheng':
        return 'M200 40 C100 40, 60 120, 60 220 C60 340, 120 450, 200 470 C280 450, 340 340, 340 220 C340 120, 300 40, 200 40 Z';
      case 'dan':
        return 'M200 50 C110 50, 70 130, 70 230 C70 350, 120 440, 200 460 C280 440, 330 350, 330 230 C330 130, 290 50, 200 50 Z';
      case 'jing':
        return 'M200 30 C90 30, 50 110, 50 210 C50 350, 110 460, 200 480 C290 460, 350 350, 350 210 C350 110, 310 30, 200 30 Z';
      case 'chou':
        return 'M200 45 C110 45, 65 125, 65 225 C65 345, 115 445, 200 465 C285 445, 335 345, 335 225 C335 125, 290 45, 200 45 Z';
      default:
        return 'M200 40 C100 40, 60 120, 60 220 C60 340, 120 450, 200 470 C280 450, 340 340, 340 220 C340 120, 300 40, 200 40 Z';
    }
  };

  const getFaceOutline = () => {
    switch (roleType) {
      case 'sheng':
        return 'M200 40 C100 40, 60 120, 60 220 C60 340, 120 450, 200 470 C280 450, 340 340, 340 220 C340 120, 300 40, 200 40 Z';
      default:
        return getFacePath();
    }
  };

  return (
    <g className="face-shape">
      <path
        d={getFacePath()}
        fill={fill}
        stroke="#2C2C2C"
        strokeWidth="2"
      />
      <path
        d={getFaceOutline()}
        fill="none"
        stroke="#1A1A1A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
