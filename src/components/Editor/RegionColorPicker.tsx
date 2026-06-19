import type { FaceRegionColors } from '@/types/face';

interface RegionColorPickerProps {
  regions: FaceRegionColors;
  onChange: (region: keyof FaceRegionColors, color: string) => void;
}

const regionLabels: { key: keyof FaceRegionColors; label: string }[] = [
  { key: 'faceBase', label: '脸型底色' },
  { key: 'forehead', label: '额头' },
  { key: 'leftEyeSocket', label: '左眼窝' },
  { key: 'rightEyeSocket', label: '右眼窝' },
  { key: 'leftCheek', label: '左面颊' },
  { key: 'rightCheek', label: '右面颊' },
  { key: 'mouth', label: '嘴岔' },
  { key: 'eyebrowPattern', label: '印堂纹' },
];

export default function RegionColorPicker({ regions, onChange }: RegionColorPickerProps) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <span className="w-1 h-4 bg-red-600 rounded-full"></span>
        分区涂色
        <span className="text-xs text-gray-400 font-normal ml-auto">
          第3步
        </span>
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {regionLabels.map(({ key, label }) => (
          <div
            key={key}
            className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200 hover:border-red-300 transition-colors"
          >
            <div className="relative">
              <input
                type="color"
                value={regions[key]}
                onChange={(e) => onChange(key, e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border-2 border-white shadow-sm"
                style={{
                  WebkitAppearance: 'none',
                  appearance: 'none',
                  padding: 0,
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-gray-600 truncate">{label}</div>
              <div className="text-xs text-gray-400 font-mono">
                {regions[key].toUpperCase()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
