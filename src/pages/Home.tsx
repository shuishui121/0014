import { useRef, useState } from 'react';
import ToolPanel from '@/components/Editor/ToolPanel';
import FaceCanvas, { FaceCanvasRef } from '@/components/Canvas/FaceCanvas';
import { useFaceStore } from '@/store/useFaceStore';
import { getRoleTemplate } from '@/data/roleTemplates';
import { exportAsSVG, exportAsPNG, generatePrintPage } from '@/utils/exportUtils';
import { Menu, X, Info } from 'lucide-react';

export default function Home() {
  const canvasRef = useRef<FaceCanvasRef>(null);
  const { roleType, colorSchemeId, regions, patterns, characterName, updatePattern, removePattern } = useFaceStore();
  const [showMobilePanel, setShowMobilePanel] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const roleTemplate = getRoleTemplate(roleType);

  const handleExportSVG = () => {
    const svgElement = canvasRef.current?.getSvgElement();
    if (svgElement) {
      exportAsSVG(svgElement, `${characterName}-脸谱.svg`);
    }
  };

  const handleExportPNG = async () => {
    const svgElement = canvasRef.current?.getSvgElement();
    if (svgElement) {
      try {
        await exportAsPNG(svgElement, `${characterName}-脸谱.png`, 3);
      } catch (error) {
        console.error('PNG导出失败:', error);
        alert('PNG导出失败，请重试');
      }
    }
  };

  const handlePrint = () => {
    const svgElement = canvasRef.current?.getSvgElement();
    if (svgElement) {
      generatePrintPage(
        svgElement,
        characterName,
        roleTemplate.name,
        roleTemplate.description
      );
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-orange-50 overflow-hidden">
      <header className="flex-shrink-0 h-14 bg-white/80 backdrop-blur-sm border-b border-red-100 flex items-center justify-between px-4 z-20">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 -ml-2 hover:bg-red-50 rounded-lg transition-colors"
            onClick={() => setShowMobilePanel(!showMobilePanel)}
          >
            {showMobilePanel ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎭</span>
            <h1 className="text-lg font-bold bg-gradient-to-r from-red-600 to-amber-600 bg-clip-text text-transparent">
              少儿戏曲脸谱生成器
            </h1>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
              {roleTemplate.name}
            </span>
            <span className="text-gray-400">·</span>
            <span className="font-medium text-gray-700">{characterName}</span>
          </div>
          <button
            className="p-2 hover:bg-red-50 rounded-lg transition-colors text-gray-500"
            onClick={() => setShowInfo(!showInfo)}
          >
            <Info size={18} />
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        <aside
          className={`
            absolute md:relative z-10
            w-72 md:w-80 h-full
            bg-white border-r border-red-100
            transform transition-transform duration-300 ease-in-out
            ${showMobilePanel ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            flex-shrink-0
          `}
        >
          <ToolPanel
            onExportSVG={handleExportSVG}
            onExportPNG={handleExportPNG}
            onPrint={handlePrint}
          />
        </aside>

        {showMobilePanel && (
          <div
            className="md:hidden absolute inset-0 bg-black/30 z-0"
            onClick={() => setShowMobilePanel(false)}
          />
        )}

        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-md">
              <FaceCanvas
                ref={canvasRef}
                roleType={roleType}
                colorSchemeId={colorSchemeId}
                regions={regions}
                patterns={patterns}
                onUpdatePattern={updatePattern}
                onRemovePattern={removePattern}
              />
            </div>
          </div>

          <div className="flex-shrink-0 p-4 text-center">
            <div className="inline-flex items-center gap-3 bg-white/70 backdrop-blur-sm rounded-full px-5 py-2 shadow-sm border border-red-100">
              <span className="text-2xl">
                {roleType === 'sheng' && '🎭'}
                {roleType === 'dan' && '👩'}
                {roleType === 'jing' && '👹'}
                {roleType === 'chou' && '🤡'}
              </span>
              <div className="text-left">
                <div className="font-bold text-gray-800">{characterName}</div>
                <div className="text-xs text-gray-500">{roleTemplate.name}</div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {showInfo && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
          onClick={() => setShowInfo(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span>🎭</span>
              关于戏曲脸谱
            </h3>
            <div className="space-y-3 text-sm text-gray-600">
              <p>
                戏曲脸谱是中国传统戏曲中用于表现人物性格和身份的化妆艺术。不同颜色和图案代表不同的人物性格：
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-red-50 p-2 rounded-lg">
                  <span className="text-red-600 font-medium">红色</span>
                  <p className="text-xs text-gray-500">忠义英勇</p>
                </div>
                <div className="bg-gray-100 p-2 rounded-lg">
                  <span className="text-gray-800 font-medium">白色</span>
                  <p className="text-xs text-gray-500">奸诈多疑</p>
                </div>
                <div className="bg-gray-800 text-white p-2 rounded-lg">
                  <span className="font-medium">黑色</span>
                  <p className="text-xs text-gray-300">刚正不阿</p>
                </div>
                <div className="bg-yellow-50 p-2 rounded-lg">
                  <span className="text-yellow-700 font-medium">黄色</span>
                  <p className="text-xs text-gray-500">勇猛彪悍</p>
                </div>
              </div>
              <p className="text-xs text-gray-400">
                提示：三步即可完成创作，先选行当，再选经典脸谱，最后自定义调整颜色或添加纹样。
              </p>
            </div>
            <button
              className="mt-6 w-full py-2.5 bg-gradient-to-r from-red-500 to-amber-500 text-white rounded-lg font-medium hover:from-red-600 hover:to-amber-600 transition-all"
              onClick={() => setShowInfo(false)}
            >
              知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
