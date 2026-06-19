import type { RoleType, FaceRegionColors } from '@/types/face';

interface FaceRegionsProps {
  roleType: RoleType;
  regions: FaceRegionColors;
  colorSchemeId?: string;
}

export default function FaceRegions({ roleType, regions, colorSchemeId }: FaceRegionsProps) {
  const getEyeSize = () => {
    switch (roleType) {
      case 'dan': return { width: 45, height: 16, offsetY: 8 };
      case 'sheng': return { width: 50, height: 20, offsetY: 0 };
      case 'jing': return { width: 70, height: 30, offsetY: -5 };
      case 'chou': return { width: 40, height: 15, offsetY: 5 };
      default: return { width: 50, height: 20, offsetY: 0 };
    }
  };

  const eyeSize = getEyeSize();
  const eyeY = 190 + eyeSize.offsetY;
  const eyeXLeft = 145;
  const eyeXRight = 255;

  return (
    <g className="face-regions">
      <path
        d="M200 50 C130 50, 85 95, 75 145 C70 175, 130 185, 200 185 C270 185, 330 175, 325 145 C315 95, 270 50, 200 50 Z"
        fill={regions.forehead}
        opacity="0.85"
      />

      {roleType === 'jing' && (
        <>
          <path
            d="M200 55 L160 80 L200 75 L240 80 Z"
            fill={regions.eyebrowPattern}
            opacity="0.8"
          />
          <path
            d="M200 70 L170 140 L200 130 L230 140 Z"
            fill={regions.eyebrowPattern}
            opacity="0.6"
          />
          <path
            d="M200 50 L200 170"
            stroke={regions.eyebrowPattern}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}

      {roleType === 'sheng' && (
        <path
          d="M200 80 Q188 110 200 140 Q212 110 200 80"
          fill={regions.eyebrowPattern}
          opacity="0.6"
        />
      )}

      {roleType === 'dan' && (
        <path
          d="M200 90 Q193 115 200 135 Q207 115 200 90"
          fill={regions.eyebrowPattern}
          opacity="0.5"
        />
      )}

      <g>
        <path
          d={`M${eyeXLeft - eyeSize.width / 2} ${eyeY} 
              Q${eyeXLeft - eyeSize.width / 4} ${eyeY - eyeSize.height / 2} ${eyeXLeft} ${eyeY - eyeSize.height / 2}
              Q${eyeXLeft + eyeSize.width / 4} ${eyeY - eyeSize.height / 2} ${eyeXLeft + eyeSize.width / 2} ${eyeY}
              Q${eyeXLeft + eyeSize.width / 4} ${eyeY + eyeSize.height / 3} ${eyeXLeft} ${eyeY + eyeSize.height / 3}
              Q${eyeXLeft - eyeSize.width / 4} ${eyeY + eyeSize.height / 3} ${eyeXLeft - eyeSize.width / 2} ${eyeY} Z`}
          fill={regions.leftEyeSocket}
        />
        <ellipse
          cx={eyeXLeft}
          cy={eyeY - 2}
          rx="8"
          ry="6"
          fill="#FFFFFF"
          opacity="0.9"
        />
        <circle cx={eyeXLeft} cy={eyeY - 2} r="3.5" fill="#1A1A1A" />
        <circle cx={eyeXLeft - 1} cy={eyeY - 3} r="1.5" fill="#FFFFFF" />
      </g>

      <g>
        <path
          d={`M${eyeXRight - eyeSize.width / 2} ${eyeY} 
              Q${eyeXRight - eyeSize.width / 4} ${eyeY - eyeSize.height / 2} ${eyeXRight} ${eyeY - eyeSize.height / 2}
              Q${eyeXRight + eyeSize.width / 4} ${eyeY - eyeSize.height / 2} ${eyeXRight + eyeSize.width / 2} ${eyeY}
              Q${eyeXRight + eyeSize.width / 4} ${eyeY + eyeSize.height / 3} ${eyeXRight} ${eyeY + eyeSize.height / 3}
              Q${eyeXRight - eyeSize.width / 4} ${eyeY + eyeSize.height / 3} ${eyeXRight - eyeSize.width / 2} ${eyeY} Z`}
          fill={regions.rightEyeSocket}
        />
        <ellipse
          cx={eyeXRight}
          cy={eyeY - 2}
          rx="8"
          ry="6"
          fill="#FFFFFF"
          opacity="0.9"
        />
        <circle cx={eyeXRight} cy={eyeY - 2} r="3.5" fill="#1A1A1A" />
        <circle cx={eyeXRight - 1} cy={eyeY - 3} r="1.5" fill="#FFFFFF" />
      </g>

      <g stroke={regions.eyebrowPattern} strokeWidth="3" fill="none" strokeLinecap="round">
        {roleType === 'dan' ? (
          <>
            <path d={`M${eyeXLeft - 30} ${eyeY - 18} Q${eyeXLeft - 10} ${eyeY - 25} ${eyeXLeft + 15} ${eyeY - 15}`} />
            <path d={`M${eyeXRight - 15} ${eyeY - 15} Q${eyeXRight + 10} ${eyeY - 25} ${eyeXRight + 30} ${eyeY - 18}`} />
          </>
        ) : roleType === 'jing' ? (
          <>
            <path d={`M${eyeXLeft - 35} ${eyeY - 35} Q${eyeXLeft - 5} ${eyeY - 30} ${eyeXLeft + 20} ${eyeY - 20}`} strokeWidth="4" />
            <path d={`M${eyeXRight - 20} ${eyeY - 20} Q${eyeXRight + 5} ${eyeY - 30} ${eyeXRight + 35} ${eyeY - 35}`} strokeWidth="4" />
          </>
        ) : (
          <>
            <path d={`M${eyeXLeft - 28} ${eyeY - 15} Q${eyeXLeft - 8} ${eyeY - 22} ${eyeXLeft + 18} ${eyeY - 12}`} />
            <path d={`M${eyeXRight - 18} ${eyeY - 12} Q${eyeXRight + 8} ${eyeY - 22} ${eyeXRight + 28} ${eyeY - 15}`} />
          </>
        )}
      </g>

      <ellipse
        cx="105"
        cy="270"
        rx="35"
        ry="30"
        fill={regions.leftCheek}
        opacity="0.6"
      />
      <ellipse
        cx="295"
        cy="270"
        rx="35"
        ry="30"
        fill={regions.rightCheek}
        opacity="0.6"
      />

      <ellipse
        cx="105"
        cy="265"
        rx="20"
        ry="15"
        fill="#FFFFFF"
        opacity="0.2"
      />
      <ellipse
        cx="295"
        cy="265"
        rx="20"
        ry="15"
        fill="#FFFFFF"
        opacity="0.2"
      />

      <path
        d={`M175 ${310 + (roleType === 'dan' ? 15 : 0)} 
            Q200 ${335 + (roleType === 'dan' ? 15 : 0)} 225 ${310 + (roleType === 'dan' ? 15 : 0)} 
            Q220 ${355 + (roleType === 'dan' ? 15 : 0)} 200 ${360 + (roleType === 'dan' ? 15 : 0)} 
            Q180 ${355 + (roleType === 'dan' ? 15 : 0)} 175 ${310 + (roleType === 'dan' ? 15 : 0)} Z`}
        fill={regions.mouth}
      />
      <path
        d={`M185 ${325 + (roleType === 'dan' ? 15 : 0)} 
            Q200 ${335 + (roleType === 'dan' ? 15 : 0)} 215 ${325 + (roleType === 'dan' ? 15 : 0)}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.4"
        strokeLinecap="round"
      />

      <path
        d="M200 200 Q195 225 200 245 Q205 225 200 200"
        fill={regions.eyebrowPattern}
        opacity="0.4"
      />

      {roleType === 'chou' && (
        <g>
          <ellipse
            cx="200"
            cy="220"
            rx="40"
            ry="32"
            fill="#FFFFFF"
            opacity="0.95"
            stroke="#E0E0E0"
            strokeWidth="1"
          />
          <ellipse
            cx="200"
            cy="215"
            rx="30"
            ry="22"
            fill="#F8F8F8"
            opacity="0.5"
          />
        </g>
      )}

      {roleType === 'jing' && (
        <g opacity="0.7">
          <path
            d="M80 250 Q100 280 90 320"
            stroke={regions.eyebrowPattern}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M320 250 Q300 280 310 320"
            stroke={regions.eyebrowPattern}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      )}

      {colorSchemeId === 'jing-baozheng' && (
        <g>
          <path
            d="M200 70 
               Q188 85 188 100 
               Q188 115 200 128 
               Q212 115 212 100 
               Q212 85 200 70 Z"
            fill="#FFFFFF"
            stroke="#E0E0E0"
            strokeWidth="1"
          />
          <path
            d="M200 75 
               Q193 88 193 100 
               Q193 112 200 123"
            fill="none"
            stroke="#F0F0F0"
            strokeWidth="2"
            opacity="0.7"
          />
          <ellipse
            cx="198"
            cy="98"
            rx="3"
            ry="10"
            fill="#FFFFFF"
            opacity="0.4"
          />
        </g>
      )}

      {colorSchemeId === 'jing-guanyu' && (
        <g>
          <path
            d={`M${eyeXLeft - 38} ${eyeY - 30} 
                Q${eyeXLeft - 10} ${eyeY - 38} ${eyeXLeft + 25} ${eyeY - 18}`}
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d={`M${eyeXRight - 25} ${eyeY - 18} 
                Q${eyeXRight + 10} ${eyeY - 38} ${eyeXRight + 38} ${eyeY - 30}`}
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M195 155 Q200 165 205 155 Q210 170 200 175 Q190 170 195 155 Z"
            fill="#8B0000"
            opacity="0.8"
          />
        </g>
      )}

      {colorSchemeId === 'jing-caocao' && (
        <g>
          <path
            d="M150 120 L165 145 L150 160"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M250 120 L235 145 L250 160"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M170 290 Q185 300 200 295 Q215 300 230 290"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {colorSchemeId === 'jing-douerdun' && (
        <g>
          <path
            d="M200 55 L175 75 L200 70 L225 75 Z"
            fill="#FFD700"
            opacity="0.9"
          />
          <circle cx="200" cy="68" r="6" fill="#FF4500" />
        </g>
      )}
    </g>
  );
}
