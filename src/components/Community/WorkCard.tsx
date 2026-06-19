import { Heart, MessageCircle, Copy, Eye } from 'lucide-react';
import type { Work, RoleType } from '@/types/face';
import FaceCanvas from '@/components/Canvas/FaceCanvas';

interface WorkCardProps {
  work: Work;
  isLiked: boolean;
  onLike: () => void;
  onCopy: () => void;
  onOpenDetail: () => void;
}

const roleIcons: Record<RoleType, string> = {
  sheng: '🎭',
  dan: '👩',
  jing: '👹',
  chou: '🤡',
};

const roleNames: Record<RoleType, string> = {
  sheng: '生',
  dan: '旦',
  jing: '净',
  chou: '丑',
};

function formatTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  if (diff < 60 * 1000) return '刚刚';
  if (diff < 60 * 60 * 1000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 24 * 60 * 60 * 1000) return `${Math.floor(diff / 3600000)}小时前`;
  if (diff < 7 * 24 * 60 * 60 * 1000) return `${Math.floor(diff / 86400000)}天前`;
  const date = new Date(timestamp);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

export default function WorkCard({ work, isLiked, onLike, onCopy, onOpenDetail }: WorkCardProps) {
  return (
    <div
      className="
        bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100
        hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer
      "
      onClick={onOpenDetail}
    >
      <div className="relative bg-gradient-to-br from-amber-50 via-red-50 to-orange-50 p-3">
        <div
          className="
            absolute top-2 left-2 z-10
            px-2 py-0.5 rounded-full text-xs font-medium
            bg-white/90 backdrop-blur-sm border border-gray-200
            flex items-center gap-1
          "
        >
          <span>{roleIcons[work.roleType]}</span>
          <span className="text-gray-700">{roleNames[work.roleType]}行</span>
        </div>

        <div className="aspect-[4/5] flex items-center justify-center">
          {work.previewDataUrl ? (
            <img
              src={work.previewDataUrl}
              alt={work.characterName}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full" style={{ pointerEvents: 'none' }}>
              <FaceCanvas
                roleType={work.roleType}
                regions={work.regions}
                patterns={work.patterns}
                onUpdatePattern={() => {}}
                onRemovePattern={() => {}}
                showControls={false}
              />
            </div>
          )}
        </div>
      </div>

      <div className="p-3 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="font-bold text-gray-800 truncate">{work.characterName}</h4>
            <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
              <span className="inline-block w-4 h-4 rounded-full bg-amber-100 text-amber-700 text-[10px] leading-4 text-center">
                {work.author.slice(0, 1)}
              </span>
              <span className="truncate">{work.author}</span>
              <span className="text-gray-300">·</span>
              <span>{formatTime(work.createdAt)}</span>
            </p>
          </div>
        </div>

        {work.description && (
          <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{work.description}</p>
        )}

        <div
          className="flex items-center justify-between pt-2 border-t border-gray-50"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={onLike}
              className={`
                flex items-center gap-1 text-xs transition-all
                ${isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-400'}
              `}
            >
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              <span className="font-medium">{work.likes.length}</span>
            </button>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MessageCircle size={16} />
              <span className="font-medium">{work.comments.length}</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={onCopy}
              className="
                flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg
                bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-600
                hover:from-indigo-100 hover:to-purple-100 transition-all font-medium
                border border-indigo-100
              "
            >
              <Copy size={14} />
              临摹
            </button>
            <button
              onClick={onOpenDetail}
              className="
                flex items-center gap-1 text-xs px-2 py-1.5 rounded-lg
                text-gray-500 hover:bg-gray-100 transition-all
              "
            >
              <Eye size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
