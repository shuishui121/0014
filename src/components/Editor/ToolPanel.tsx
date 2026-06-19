import { useState } from 'react';
import RoleSelector from './RoleSelector';
import ColorSchemeList from './ColorSchemeList';
import RegionColorPicker from './RegionColorPicker';
import PatternLibrary from './PatternLibrary';
import ExportButtons from './ExportButtons';
import type { RoleType, FaceRegionColors, PatternType } from '@/types/face';
import { useFaceStore } from '@/store/useFaceStore';
import { ChevronUp, ChevronDown, Palette, Sparkles } from 'lucide-react';

interface ToolPanelProps {
  onExportSVG: () => void;
  onExportPNG: () => void;
  onPrint: () => void;
  onPublish: () => void;
  onShare: () => void;
  onGoCommunity: () => void;
}

export default function ToolPanel({
  onExportSVG,
  onExportPNG,
  onPrint,
  onPublish,
  onShare,
  onGoCommunity,
}: ToolPanelProps) {
  const {
    roleType,
    colorSchemeId,
    regions,
    setRoleType,
    setColorScheme,
    setRegionColor,
    addPattern,
    resetFace,
  } = useFaceStore();

  const [colorSectionOpen, setColorSectionOpen] = useState(true);
  const [patternSectionOpen, setPatternSectionOpen] = useState(true);

  const handleRoleChange = (role: RoleType) => {
    setRoleType(role);
  };

  const handleSchemeChange = (schemeId: string) => {
    setColorScheme(schemeId);
  };

  const handleRegionChange = (region: keyof FaceRegionColors, color: string) => {
    setRegionColor(region, color);
  };

  const handleAddPattern = (type: PatternType) => {
    addPattern(type);
  };

  return (
    <div className="h-full overflow-y-auto p-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <span className="text-2xl">🎭</span>
          脸谱生成器
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          三步打造你的专属戏曲脸谱
        </p>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
        <div className="flex items-start gap-2">
          <span className="text-lg">📝</span>
          <div>
            <div className="text-sm font-medium text-red-800">操作步骤</div>
            <div className="text-xs text-red-600 mt-1 space-y-0.5">
              <div>1. 选择行当（生旦净丑）</div>
              <div>2. 选择经典脸谱配色</div>
              <div>3. 调整颜色或添加纹样</div>
            </div>
          </div>
        </div>
      </div>

      <RoleSelector currentRole={roleType} onSelect={handleRoleChange} />

      <ColorSchemeList
        roleType={roleType}
        currentSchemeId={colorSchemeId}
        onSelect={handleSchemeChange}
      />

      <div className="mb-4">
        <button
          onClick={() => setColorSectionOpen(!colorSectionOpen)}
          className="w-full flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200 hover:border-red-300 transition-colors"
        >
          <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Palette size={16} className="text-red-500" />
            自定义颜色
          </span>
          {colorSectionOpen ? (
            <ChevronUp size={18} className="text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-400" />
          )}
        </button>

        {colorSectionOpen && (
          <div className="mt-3">
            <RegionColorPicker regions={regions} onChange={handleRegionChange} />
          </div>
        )}
      </div>

      <div className="mb-4">
        <button
          onClick={() => setPatternSectionOpen(!patternSectionOpen)}
          className="w-full flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200 hover:border-red-300 transition-colors"
        >
          <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Sparkles size={16} className="text-amber-500" />
            添加纹样装饰
          </span>
          {patternSectionOpen ? (
            <ChevronUp size={18} className="text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-400" />
          )}
        </button>

        {patternSectionOpen && (
          <div className="mt-3">
            <PatternLibrary onAddPattern={handleAddPattern} />
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-gray-200">
        <ExportButtons
          onExportSVG={onExportSVG}
          onExportPNG={onExportPNG}
          onPrint={onPrint}
          onReset={resetFace}
          onPublish={onPublish}
          onShare={onShare}
          onGoCommunity={onGoCommunity}
        />
      </div>
    </div>
  );
}
