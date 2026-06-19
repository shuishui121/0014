import { useState, useRef, useEffect } from 'react';
import { X, Heart, MessageCircle, Send, Copy, Share2, Clock } from 'lucide-react';
import type { Work, RoleType, Comment } from '@/types/face';
import FaceCanvas, { FaceCanvasRef } from '@/components/Canvas/FaceCanvas';
import ShareDialog from './ShareDialog';
import { generateShareLink } from '@/utils/communityUtils';

interface WorkDetailDialogProps {
  work: Work | null;
  isLiked: boolean;
  onClose: () => void;
  onLike: () => void;
  onComment: (content: string) => void;
  onCopy: () => void;
}

const roleIcons: Record<RoleType, string> = {
  sheng: '🎭',
  dan: '👩',
  jing: '👹',
  chou: '🤡',
};

const roleNames: Record<RoleType, string> = {
  sheng: '生行',
  dan: '旦行',
  jing: '净行',
  chou: '丑行',
};

function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const now = Date.now();
  const diff = now - timestamp;
  if (diff < 60 * 1000) return '刚刚';
  if (diff < 60 * 60 * 1000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 24 * 60 * 60 * 1000) return `${Math.floor(diff / 3600000)}小时前`;
  return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function formatFullTime(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export default function WorkDetailDialog({
  work,
  isLiked,
  onClose,
  onLike,
  onComment,
  onCopy,
}: WorkDetailDialogProps) {
  const [commentInput, setCommentInput] = useState('');
  const [shareOpen, setShareOpen] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const canvasRef = useRef<FaceCanvasRef>(null);
  const commentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (work) {
      setCommentInput('');
    }
  }, [work]);

  useEffect(() => {
    if (commentsRef.current && work) {
      commentsRef.current.scrollTop = commentsRef.current.scrollHeight;
    }
  }, [work]);

  if (!work) return null;

  const handleSendComment = () => {
    if (!commentInput.trim()) return;
    onComment(commentInput);
    setCommentInput('');
  };

  const handleShare = () => {
    const link = generateShareLink({
      roleType: work.roleType,
      regions: work.regions,
      patterns: work.patterns,
      characterName: work.characterName,
      author: work.author,
    });
    setShareLink(link);
    setShareOpen(true);
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="
            bg-white rounded-2xl w-full max-w-4xl h-[90vh] max-h-[700px]
            shadow-2xl overflow-hidden flex flex-col md:flex-row
          "
          onClick={(e) => e.stopPropagation()}
        >
          <div className="md:w-1/2 bg-gradient-to-br from-amber-50 via-red-50 to-orange-50 p-6 flex flex-col relative border-b md:border-b-0 md:border-r border-gray-100">
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-lg hover:bg-white transition-colors text-gray-500 shadow-sm z-10"
            >
              <X size={18} />
            </button>

            <div className="flex-1 flex items-center justify-center min-h-[250px] md:min-h-0">
              {work.previewDataUrl ? (
                <img
                  src={work.previewDataUrl}
                  alt={work.characterName}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="w-full max-w-[300px]" style={{ pointerEvents: 'none' }}>
                  <FaceCanvas
                    ref={canvasRef}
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

            <div className="mt-4 flex items-center gap-3">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/90 rounded-full text-sm font-medium border border-gray-200">
                <span>{roleIcons[work.roleType]}</span>
                {roleNames[work.roleType]}
              </span>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock size={14} />
                <span>{formatFullTime(work.createdAt)}</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 flex flex-col h-full max-h-[500px] md:max-h-none">
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold text-gray-800 truncate">{work.characterName}</h2>
                  <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-red-400 to-amber-400 text-white text-sm font-bold">
                      {work.author.slice(0, 1)}
                    </span>
                    <span className="font-medium text-gray-700">{work.author}</span>
                    <span className="text-gray-300">·</span>
                    <span>创作者</span>
                  </p>
                </div>
              </div>

              {work.description && (
                <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-3 leading-relaxed">
                  {work.description}
                </p>
              )}

              <div className="flex items-center gap-2 mt-4">
                <button
                  onClick={onCopy}
                  className="
                    flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium
                    bg-gradient-to-r from-indigo-500 to-purple-500 text-white
                    hover:from-indigo-600 hover:to-purple-600 transition-all shadow-md
                  "
                >
                  <Copy size={18} />
                  临摹这个作品
                </button>
                <button
                  onClick={handleShare}
                  className="
                    flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium
                    bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors
                  "
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-5 py-3 bg-gray-50 border-b border-gray-100">
              <button
                onClick={onLike}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all
                  ${isLiked
                    ? 'bg-red-50 text-red-500'
                    : 'hover:bg-gray-100 text-gray-600'
                  }
                `}
              >
                <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
                <span>{work.likes.length} 赞</span>
              </button>
              <div className="flex items-center gap-2 text-gray-600">
                <MessageCircle size={18} />
                <span className="font-medium">{work.comments.length} 条评论</span>
              </div>
            </div>

            <div ref={commentsRef} className="flex-1 overflow-y-auto px-5 py-3 space-y-3">
              {work.comments.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 py-8">
                  <MessageCircle size={40} className="mb-2 opacity-40" />
                  <p className="text-sm">还没有评论，快来抢沙发吧！</p>
                </div>
              ) : (
                work.comments.map((comment: Comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-amber-300 to-orange-300 flex items-center justify-center text-white text-xs font-bold">
                      {comment.author.slice(0, 1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-gray-800">{comment.author}</span>
                        <span className="text-xs text-gray-400 flex-shrink-0">{formatTime(comment.createdAt)}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-0.5 leading-relaxed break-words">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-3 border-t border-gray-100 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendComment();
                    }
                  }}
                  placeholder="说点什么吧~"
                  maxLength={100}
                  className="
                    flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl
                    text-sm focus:outline-none focus:border-red-300 focus:ring-2 focus:ring-red-100
                  "
                />
                <button
                  onClick={handleSendComment}
                  disabled={!commentInput.trim()}
                  className="
                    px-4 py-2.5 rounded-xl font-medium flex items-center gap-1.5
                    bg-gradient-to-r from-red-500 to-amber-500 text-white
                    hover:from-red-600 hover:to-amber-600 transition-all shadow-md
                    disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:from-red-500 disabled:hover:to-amber-500
                  "
                >
                  <Send size={16} />
                  发送
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        shareLink={shareLink}
        characterName={work.characterName}
      />
    </>
  );
}
