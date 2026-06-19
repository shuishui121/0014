import type { RoleType } from '@/types/face';
import { roleTemplates } from '@/data/roleTemplates';

interface RoleSelectorProps {
  currentRole: RoleType;
  onSelect: (role: RoleType) => void;
}

export default function RoleSelector({ currentRole, onSelect }: RoleSelectorProps) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <span className="w-1 h-4 bg-red-600 rounded-full"></span>
        选择行当
      </h3>
      <div className="grid grid-cols-4 gap-2">
        {roleTemplates.map((role) => (
          <button
            key={role.id}
            onClick={() => onSelect(role.id)}
            className={`
              py-3 px-2 rounded-lg text-sm font-medium transition-all duration-200
              ${currentRole === role.id
                ? 'bg-red-600 text-white shadow-lg shadow-red-200 transform scale-105'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-red-300 hover:bg-red-50'
              }
            `}
          >
            <div className="text-lg mb-1">
              {role.id === 'sheng' && '生'}
              {role.id === 'dan' && '旦'}
              {role.id === 'jing' && '净'}
              {role.id === 'chou' && '丑'}
            </div>
            <div className={`text-xs ${currentRole === role.id ? 'text-red-100' : 'text-gray-400'}`}>
              {role.name}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
