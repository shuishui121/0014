import { Download, FileImage, Printer, RefreshCw } from 'lucide-react';

interface ExportButtonsProps {
  onExportSVG: () => void;
  onExportPNG: () => void;
  onPrint: () => void;
  onReset: () => void;
  isExporting?: boolean;
}

export default function ExportButtons({
  onExportSVG,
  onExportPNG,
  onPrint,
  onReset,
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
      
      <p className="text-xs text-gray-400 text-center">
        SVG可无限缩放，PNG为透明背景
      </p>
    </div>
  );
}
