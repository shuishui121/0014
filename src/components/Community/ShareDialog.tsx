import { useState } from 'react';
import { X, Copy, Check, Link2 } from 'lucide-react';

interface ShareDialogProps {
  open: boolean;
  onClose: () => void;
  shareLink: string;
  characterName: string;
}

export default function ShareDialog({ open, onClose, shareLink, characterName }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('textarea');
      input.value = shareLink;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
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
            <Link2 className="text-red-500" size={22} />
            分享作品
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-gradient-to-r from-amber-50 to-red-50 rounded-xl p-4 text-center">
            <div className="text-4xl mb-2">🎭</div>
            <div className="text-lg font-bold text-gray-800">{characterName}</div>
            <div className="text-sm text-gray-500 mt-1">把你的作品分享给小伙伴吧！</div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">分享链接</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={shareLink}
                className="flex-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none"
              />
              <button
                onClick={handleCopy}
                className={`
                  flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-medium text-sm transition-all
                  ${copied
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gradient-to-r from-red-500 to-amber-500 text-white hover:from-red-600 hover:to-amber-600 shadow-md'
                  }
                `}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? '已复制' : '复制'}
              </button>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-blue-700 space-y-1">
            <div className="font-medium">💡 小提示</div>
            <div>把链接发给朋友，他们打开后就能看到你的作品，还可以临摹修改哦！</div>
          </div>
        </div>

        <div className="p-5 bg-gray-50 border-t border-gray-100">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
}
