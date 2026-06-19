import type { PatternType } from '@/types/face';
import YuanbaoPattern from '../Canvas/patterns/YuanbaoPattern';
import TaijiPattern from '../Canvas/patterns/TaijiPattern';
import FlamePattern from '../Canvas/patterns/FlamePattern';
import BatPattern from '../Canvas/patterns/BatPattern';

interface PatternLibraryProps {
  onAddPattern: (type: PatternType) => void;
}

const patterns: { type: PatternType; name: string; desc: string }[] = [
  { type: 'yuanbao', name: '元宝纹', desc: '招财进宝' },
  { type: 'taiji', name: '太极图', desc: '阴阳调和' },
  { type: 'flame', name: '火焰纹', desc: '红红火火' },
  { type: 'bat', name: '蝙蝠纹', desc: '福到眼前' },
];

export default function PatternLibrary({ onAddPattern }: PatternLibraryProps) {
  const renderPatternIcon = (type: PatternType) => {
    const size = 40;
    switch (type) {
      case 'yuanbao':
        return <YuanbaoPattern color="#FFD700" size={size} />;
      case 'taiji':
        return <TaijiPattern size={size} />;
      case 'flame':
        return <FlamePattern color="#FF6347" size={size} />;
      case 'bat':
        return <BatPattern color="#DC143C" size={size} />;
      default:
        return null;
    }
  };

  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <span className="w-1 h-4 bg-red-600 rounded-full"></span>
        传统纹样
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {patterns.map(({ type, name, desc }) => (
          <button
            key={type}
            onClick={() => onAddPattern(type)}
            className="
              p-3 bg-white rounded-lg border border-gray-200
              hover:border-red-400 hover:bg-red-50 hover:shadow-md
              transition-all duration-200 text-left
              active:scale-95
            "
          >
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-lg">
                {renderPatternIcon(type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-800">{name}</div>
                <div className="text-xs text-gray-400">{desc}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-2 text-center">
        点击添加纹样，可在画布上拖拽调整位置和大小
      </p>
    </div>
  );
}
