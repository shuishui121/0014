import type { RoleType } from '@/types/face';

interface FaceShapeProps {
  roleType: RoleType;
  fill: string;
}

export default function FaceShape({ roleType, fill }: FaceShapeProps) {
  const getFacePath = () => {
    switch (roleType) {
      case 'sheng':
        return 'M200 50 C130 50, 80 100, 70 165 C60 235, 65 320, 95 385 C125 450, 165 475, 200 480 C235 475, 275 450, 305 385 C335 320, 340 235, 330 165 C320 100, 270 50, 200 50 Z';
      case 'dan':
        return 'M200 55 C135 55, 85 105, 75 170 C65 240, 70 325, 100 385 C125 445, 165 465, 200 470 C235 465, 275 445, 300 385 C330 325, 335 240, 325 170 C315 105, 265 55, 200 55 Z';
      case 'jing':
        return 'M200 40 C115 40, 60 100, 55 170 C45 245, 55 330, 95 395 C130 460, 170 485, 200 490 C230 485, 270 460, 305 395 C345 330, 355 245, 345 170 C340 100, 285 40, 200 40 Z';
      case 'chou':
        return 'M200 55 C125 55, 75 105, 65 175 C55 245, 60 325, 90 390 C120 455, 165 478, 200 482 C235 478, 280 455, 310 390 C340 325, 345 245, 335 175 C325 105, 275 55, 200 55 Z';
      default:
        return 'M200 50 C130 50, 80 100, 70 165 C60 235, 65 320, 95 385 C125 450, 165 475, 200 480 C235 475, 275 450, 305 385 C335 320, 340 235, 330 165 C320 100, 270 50, 200 50 Z';
    }
  };

  const getFaceOutline = () => {
    switch (roleType) {
      case 'sheng':
        return 'M200 50 C130 50, 80 100, 70 165 C60 235, 65 320, 95 385 C125 450, 165 475, 200 480 C235 475, 275 450, 305 385 C335 320, 340 235, 330 165 C320 100, 270 50, 200 50 Z';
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
