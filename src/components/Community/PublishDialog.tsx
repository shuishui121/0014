import { useState } from 'react';
import { X, Upload, Sparkles } from 'lucide-react';

interface PublishDialogProps {
  open: boolean;
  onClose: () => void;
  characterName: string;
  onConfirm: (description: string) => void;
}

export default function PublishDialog({ open, onClose, characterName, onConfirm }: PublishDialogProps) {
  const [description, setDescription] = useState('');

  if (!open) return null;

  const handleConfirm = () => {
    onConfirm(description.trim());
    setDescription('');
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Upload className="text-emerald-500" size={22} />
            发布到作品广场
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center text-2xl">
                🎭
              </div>
              <div>
                <div className="text-xs text-gray-500">即将发布</div>
                <div className="text-lg font-bold text-gray-800">{characterName}</div>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              创作说明 <span className="text-gray-400 font-normal">（选填）</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={200}
              rows={4}
              placeholder="说说你创作这个脸谱的想法吧~ 比如：我画的关羽，参考了三国演义里的形象..."
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-red-300 focus:ring-2 focus:ring-red-100 resize-none"
            />
            <div className="text-right text-xs text-gray-400 mt-1">{description.length}/200</div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 text-xs text-amber-700 space-y-1">
            <div className="font-medium flex items-center gap-1">
              <Sparkles size={14} />
              发布须知
            </div>
            <ul className="list-disc list-inside space-y-0.5">
              <li>作品最多保留 50 个，超出会自动删除最早的</li>
              <li>其他小朋友可以点赞、评论和临摹你的作品</li>
              <li>请使用文明用语哦~</li>
            </ul>
          </div>
        </div>

        <div className="p-5 bg-gray-50 border-t border-gray-100 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition-all shadow-md"
          >
            立即发布
          </button>
        </div>
      </div>
    </div>
  );
}
