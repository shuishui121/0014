import { useRef, useState, useCallback, useEffect } from 'react';
import type { PatternItem } from '@/types/face';
import YuanbaoPattern from './patterns/YuanbaoPattern';
import TaijiPattern from './patterns/TaijiPattern';
import FlamePattern from './patterns/FlamePattern';
import BatPattern from './patterns/BatPattern';
import { X, Move } from 'lucide-react';

interface DraggablePatternProps {
  pattern: PatternItem;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<PatternItem>) => void;
  onRemove: () => void;
  viewBoxWidth?: number;
}

const PATTERN_SIZE = 60;

export default function DraggablePattern({
  pattern,
  isSelected,
  onSelect,
  onUpdate,
  onRemove,
}: DraggablePatternProps) {
  const containerRef = useRef<SVGGElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, patternX: 0, patternY: 0 });
  const resizeStartRef = useRef({ distance: 0, scale: 0 });

  const renderPattern = () => {
    switch (pattern.type) {
      case 'yuanbao':
        return <YuanbaoPattern color={pattern.color} size={PATTERN_SIZE} />;
      case 'taiji':
        return <TaijiPattern size={PATTERN_SIZE} />;
      case 'flame':
        return <FlamePattern color={pattern.color} size={PATTERN_SIZE} />;
      case 'bat':
        return <BatPattern color={pattern.color} size={PATTERN_SIZE} />;
      default:
        return null;
    }
  };

  const getSvgPoint = useCallback((clientX: number, clientY: number) => {
    const svg = containerRef.current?.closest('svg');
    if (!svg) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
    return { x: svgP.x, y: svgP.y };
  }, []);

  const handleDragStart = useCallback((clientX: number, clientY: number) => {
    const point = getSvgPoint(clientX, clientY);
    dragStartRef.current = {
      x: point.x,
      y: point.y,
      patternX: pattern.x,
      patternY: pattern.y,
    };
    setIsDragging(true);
    onSelect();
  }, [pattern.x, pattern.y, getSvgPoint, onSelect]);

  const handleResizeStart = useCallback((clientX: number, clientY: number, e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    const point = getSvgPoint(clientX, clientY);
    const dx = point.x - pattern.x;
    const dy = point.y - pattern.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    resizeStartRef.current = {
      distance,
      scale: pattern.scale,
    };
    setIsResizing(true);
    onSelect();
  }, [pattern.x, pattern.y, pattern.scale, getSvgPoint, onSelect]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      const point = getSvgPoint(e.clientX, e.clientY);
      const dx = point.x - dragStartRef.current.x;
      const dy = point.y - dragStartRef.current.y;
      onUpdate({
        x: dragStartRef.current.patternX + dx,
        y: dragStartRef.current.patternY + dy,
      });
    }
    if (isResizing) {
      const point = getSvgPoint(e.clientX, e.clientY);
      const dx = point.x - pattern.x;
      const dy = point.y - pattern.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const scale = (distance / resizeStartRef.current.distance) * resizeStartRef.current.scale;
      const clampedScale = Math.max(0.3, Math.min(3, scale));
      onUpdate({ scale: clampedScale });
    }
  }, [isDragging, isResizing, getSvgPoint, onUpdate, pattern.x, pattern.y]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    e.preventDefault();
    if (isDragging && e.touches.length === 1) {
      const touch = e.touches[0];
      const point = getSvgPoint(touch.clientX, touch.clientY);
      const dx = point.x - dragStartRef.current.x;
      const dy = point.y - dragStartRef.current.y;
      onUpdate({
        x: dragStartRef.current.patternX + dx,
        y: dragStartRef.current.patternY + dy,
      });
    }
  }, [isDragging, getSvgPoint, onUpdate]);

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
  }, []);

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleDragEnd);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleDragEnd);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleDragEnd);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleDragEnd);
      };
    }
  }, [isDragging, isResizing, handleMouseMove, handleTouchMove, handleDragEnd]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleDragStart(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      handleDragStart(touch.clientX, touch.clientY);
    }
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    handleResizeStart(e.clientX, e.clientY, e);
  };

  const handleResizeTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      handleResizeStart(touch.clientX, touch.clientY, e);
    }
  };

  const scaledSize = PATTERN_SIZE * pattern.scale;
  const halfSize = scaledSize / 2;

  return (
    <g
      ref={containerRef}
      transform={`translate(${pattern.x}, ${pattern.y}) scale(${pattern.scale})`}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      <g transform="translate(-30, -30)">
        {renderPattern()}
      </g>

      {isSelected && (
        <g transform={`translate(${-halfSize / pattern.scale}, ${-halfSize / pattern.scale})`}>
          <rect
            x="0"
            y="0"
            width={PATTERN_SIZE}
            height={PATTERN_SIZE}
            fill="none"
            stroke="#C8102E"
            strokeWidth="2"
            strokeDasharray="5,3"
          />
          
          <circle
            cx={PATTERN_SIZE}
            cy={PATTERN_SIZE}
            r="8"
            fill="#FFFFFF"
            stroke="#C8102E"
            strokeWidth="2"
            style={{ cursor: 'se-resize' }}
            onMouseDown={handleResizeMouseDown}
            onTouchStart={handleResizeTouchStart}
          />
          <text
            x={PATTERN_SIZE}
            y={PATTERN_SIZE + 4}
            textAnchor="middle"
            fontSize="10"
            fill="#C8102E"
            style={{ pointerEvents: 'none' }}
          >
            ↘
          </text>

          <g
            transform={`translate(${PATTERN_SIZE - 2}, -2)`}
            style={{ cursor: 'pointer' }}
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
          >
            <circle r="8" fill="#C8102E" />
            <text x="0" y="3" textAnchor="middle" fontSize="10" fill="#FFFFFF">
              ×
            </text>
          </g>
        </g>
      )}
    </g>
  );
}
