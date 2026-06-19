import { useRef, useState, forwardRef, useImperativeHandle } from 'react';
import type { RoleType, FaceRegionColors, PatternItem } from '@/types/face';
import FaceShape from './FaceShape';
import FaceRegions from './FaceRegions';
import DraggablePattern from './DraggablePattern';

interface FaceCanvasProps {
  roleType: RoleType;
  regions: FaceRegionColors;
  patterns: PatternItem[];
  colorSchemeId?: string;
  onUpdatePattern: (id: string, updates: Partial<PatternItem>) => void;
  onRemovePattern: (id: string) => void;
  showControls?: boolean;
}

export interface FaceCanvasRef {
  getSvgElement: () => SVGSVGElement | null;
}

const FaceCanvas = forwardRef<FaceCanvasRef, FaceCanvasProps>(
  ({ roleType, regions, patterns, colorSchemeId, onUpdatePattern, onRemovePattern, showControls = true }, ref) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const [selectedPatternId, setSelectedPatternId] = useState<string | null>(null);

    useImperativeHandle(ref, () => ({
      getSvgElement: () => svgRef.current,
    }));

    const handleCanvasClick = () => {
      setSelectedPatternId(null);
    };

    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div
          className="relative"
          style={{
            width: '100%',
            maxWidth: '400px',
            aspectRatio: '400 / 500',
            backgroundImage: `
              linear-gradient(45deg, #e5e5e5 25%, transparent 25%),
              linear-gradient(-45deg, #e5e5e5 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, #e5e5e5 75%),
              linear-gradient(-45deg, transparent 75%, #e5e5e5 75%)
            `,
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
            backgroundColor: '#fafafa',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }}
        >
          <svg
            ref={svgRef}
            viewBox="0 0 400 500"
            className="w-full h-full"
            onClick={handleCanvasClick}
            style={{ touchAction: 'none' }}
          >
            <defs>
              <radialGradient id="faceShadow" cx="50%" cy="30%" r="60%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.1)" />
              </radialGradient>
            </defs>

            <g id="face-container">
              <FaceShape roleType={roleType} fill={regions.faceBase} />
              <FaceRegions roleType={roleType} regions={regions} colorSchemeId={colorSchemeId} />

              <ellipse
                cx="200"
                cy="250"
                rx="130"
                ry="180"
                fill="url(#faceShadow)"
                pointerEvents="none"
              />
            </g>

            {patterns.map((pattern) => (
              <DraggablePattern
                key={pattern.id}
                pattern={pattern}
                isSelected={selectedPatternId === pattern.id && showControls}
                onSelect={() => setSelectedPatternId(pattern.id)}
                onUpdate={(updates) => onUpdatePattern(pattern.id, updates)}
                onRemove={() => onRemovePattern(pattern.id)}
              />
            ))}
          </svg>
        </div>
      </div>
    );
  }
);

FaceCanvas.displayName = 'FaceCanvas';

export default FaceCanvas;
