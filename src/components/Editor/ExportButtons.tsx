import { Download, FileImage, Printer, RefreshCw, Upload, Share2 } from 'lucide-react';

interface ExportButtonsProps {
  onExportSVG: () => void;
  onExportPNG: () => void;
  onPrint: () => void;
  onReset: () => void;
  onPublish: () => void;
  onShare: () => void;
  onGoCommunity: () => void;
  isExporting?: boolean;
}

export default function ExportButtons({
  onExportSVG,
  onExportPNG,
  onPrint,
  onReset,
  onPublish,
  onShare,
  onGoCommunity,
  isExporting = false,
}: ExportButtonsProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <span className="w-1 h-4 bg-red-600 rounded-full"></span>
        导出作品
      </h3>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onExportSVG}
          disabled={isExporting}
          className="
            flex items-center justify-center gap-2 py-2.5 px-3
            bg-gradient-to-r from-amber-500 to-amber-600
            text-white text-sm font-medium rounded-lg
            hover:from-amber-600 hover:to-amber-700
            active:scale-95 transition-all duration-200
            shadow-md hover:shadow-lg
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          <Download size={16} />
          SVG矢量
        </button>

        <button
          onClick={onExportPNG}
          disabled={isExporting}
          className="
            flex items-center justify-center gap-2 py-2.5 px-3
            bg-gradient-to-r from-emerald-500 to-emerald-600
            text-white text-sm font-medium rounded-lg
            hover:from-emerald-600 hover:to-emerald-700
            active:scale-95 transition-all duration-200
            shadow-md hover:shadow-lg
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          <FileImage size={16} />
          PNG图片
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onPrint}
          className="
            flex items-center justify-center gap-2 py-2.5 px-3
            bg-gradient-to-r from-blue-500 to-blue-600
            text-white text-sm font-medium rounded-lg
            hover:from-blue-600 hover:to-blue-700
            active:scale-95 transition-all duration-200
            shadow-md hover:shadow-lg
          "
        >
          <Printer size={16} />
          打印页
        </button>

        <button
          onClick={onReset}
          className="
            flex items-center justify-center gap-2 py-2.5 px-3
            bg-gray-100 text-gray-700 text-sm font-medium rounded-lg
            hover:bg-gray-200
            active:scale-95 transition-all duration-200
            border border-gray-200
          "
        >
          <RefreshCw size={16} />
          重置
        </button>
      </div>

      <div className="pt-2 border-t border-gray-100 space-y-2">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <span className="w-1 h-4 bg-purple-600 rounded-full"></span>
          作品广场
        </h3>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onPublish}
            className="
              flex items-center justify-center gap-2 py-2.5 px-3
              bg-gradient-to-r from-emerald-500 to-teal-500
              text-white text-sm font-medium rounded-lg
              hover:from-emerald-600 hover:to-teal-600
              active:scale-95 transition-all duration-200
              shadow-md hover:shadow-lg
            "
          >
            <Upload size={16} />
            发布作品
          </button>

          <button
            onClick={onShare}
            className="
              flex items-center justify-center gap-2 py-2.5 px-3
              bg-gradient-to-r from-pink-500 to-rose-500
              text-white text-sm font-medium rounded-lg
              hover:from-pink-600 hover:to-rose-600
              active:scale-95 transition-all duration-200
              shadow-md hover:shadow-lg
            "
          >
            <Share2 size={16} />
            分享链接
          </button>
        </div>

        <button
          onClick={onGoCommunity}
          className="
            w-full flex items-center justify-center gap-2 py-2.5 px-3
            bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
            text-white text-sm font-medium rounded-lg
            hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600
            active:scale-95 transition-all duration-200
            shadow-md hover:shadow-lg
          "
        >
          <span>🎨</span>
          逛作品广场
        </button>
      </div>

      <p className="text-xs text-gray-400 text-center pt-1">
        SVG可无限缩放，发布后可让小伙伴点赞临摹
      </p>
    </div>
  );
}
