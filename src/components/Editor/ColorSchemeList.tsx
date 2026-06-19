import type { RoleType, ColorScheme } from '@/types/face';
import { getRoleTemplate } from '@/data/roleTemplates';

interface ColorSchemeListProps {
  roleType: RoleType;
  currentSchemeId: string;
  onSelect: (schemeId: string) => void;
}

export default function ColorSchemeList({ roleType, currentSchemeId, onSelect }: ColorSchemeListProps) {
  const role = getRoleTemplate(roleType);

  const renderSchemePreview = (scheme: ColorScheme) => {
    const colors = [
      scheme.regions.faceBase,
      scheme.regions.forehead,
      scheme.regions.leftEyeSocket,
      scheme.regions.leftCheek,
      scheme.regions.mouth,
    ];

    return (
      <div className="w-full h-12 rounded-lg overflow-hidden flex">
        {colors.map((color, index) => (
          <div
            key={index}
            className="flex-1"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <span className="w-1 h-4 bg-red-600 rounded-full"></span>
        经典脸谱
        <span className="text-xs text-gray-400 font-normal ml-auto">
          第2步
        </span>
      </h3>
      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {role.colorSchemes.map((scheme) => (
          <button
            key={scheme.id}
            onClick={() => onSelect(scheme.id)}
            className={`
              w-full p-3 rounded-lg text-left transition-all duration-200
              ${currentSchemeId === scheme.id
                ? 'bg-red-50 border-2 border-red-500 shadow-md'
                : 'bg-white border border-gray-200 hover:border-red-300 hover:bg-red-50'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md flex-shrink-0">
                <div
                  className="w-full h-full"
                  style={{ backgroundColor: scheme.regions.faceBase }}
                >
                  <div
                    className="w-full h-3/5"
                    style={{ backgroundColor: scheme.regions.forehead }}
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-800 text-sm">
                  {scheme.name}
                </div>
                <div className="text-xs text-gray-500 truncate">
                  {scheme.character} · {scheme.description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
