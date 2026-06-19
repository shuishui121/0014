import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ToolPanel from '@/components/Editor/ToolPanel';
import FaceCanvas, { FaceCanvasRef } from '@/components/Canvas/FaceCanvas';
import { useFaceStore } from '@/store/useFaceStore';
import { getRoleTemplate } from '@/data/roleTemplates';
import { exportAsSVG, exportAsPNG, generatePrintPage } from '@/utils/exportUtils';
import { parseShareLinkFromHash, clearShareHash } from '@/utils/communityUtils';
import ShareDialog from '@/components/Community/ShareDialog';
import PublishDialog from '@/components/Community/PublishDialog';
import { Menu, X, Info, XCircle, User } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const canvasRef = useRef<FaceCanvasRef>(null);
  const {
    roleType,
    colorSchemeId,
    regions,
    patterns,
    characterName,
    updatePattern,
    removePattern,
    copiedFromWork,
    clearCopiedFrom,
    initCommunity,
    publishWork,
    generateShareLinkForCurrent,
    importFromShareConfig,
  } = useFaceStore();

  const [showMobilePanel, setShowMobilePanel] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [publishOpen, setPublishOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'info'; message: string } | null>(null);

  const roleTemplate = getRoleTemplate(roleType);

  useEffect(() => {
    initCommunity();
  }, [initCommunity]);

  useEffect(() => {
    const config = parseShareLinkFromHash();
    if (config) {
      importFromShareConfig(config);
      clearShareHash();
      setToast({
        type: 'success',
        message: config.author
          ? `已导入 ${config.author} 的作品「${config.characterName}」`
          : `已导入作品「${config.characterName}」`,
      });
      setTimeout(() => setToast(null), 4000);
    }
  }, [importFromShareConfig]);

  const showToast = (type: 'success' | 'info', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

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

  const handlePublish = () => {
    setPublishOpen(true);
  };

  const handlePublishConfirm = (description: string) => {
    const svgElement = canvasRef.current?.getSvgElement() || null;
    const result = publishWork({ description, svgElement });
    setPublishOpen(false);
    if (result) {
      showToast('success', '作品发布成功！快去广场看看吧~');
    }
  };

  const handleShare = () => {
    const svgElement = canvasRef.current?.getSvgElement() || null;
    const link = generateShareLinkForCurrent(svgElement);
    setShareLink(link);
    setShareOpen(true);
  };

  const handleGoCommunity = () => {
    navigate('/community');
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
          <button
            onClick={handleGoCommunity}
            className="
              hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
              bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white
              hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all shadow-sm
            "
          >
            <span>🎨</span>
            作品广场
          </button>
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

      {copiedFromWork && (
        <div className="flex-shrink-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-4 py-2 flex items-center justify-between gap-3 shadow-md z-10">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <User size={16} className="flex-shrink-0" />
            <span className="text-sm truncate">
              临摹自 <span className="font-bold">{copiedFromWork.author}</span> 的作品
              「<span className="font-bold">{copiedFromWork.characterName}</span>」，
              可以继续修改哦~
            </span>
          </div>
          <button
            onClick={clearCopiedFrom}
            className="flex-shrink-0 p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <XCircle size={18} />
          </button>
        </div>
      )}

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
            onPublish={handlePublish}
            onShare={handleShare}
            onGoCommunity={handleGoCommunity}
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

      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-pulse">
          <div
            className={`
              px-5 py-3 rounded-full shadow-lg text-sm font-medium flex items-center gap-2
              ${toast.type === 'success'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                : 'bg-white text-gray-700 border border-gray-200'
              }
            `}
          >
            {toast.type === 'success' && <span>✅</span>}
            {toast.message}
          </div>
        </div>
      )}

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
              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-500 font-medium mb-2">🎨 新增功能：作品广场</p>
                <ul className="text-xs text-gray-500 space-y-1 list-disc list-inside">
                  <li>创作完成后可以发布到作品广场</li>
                  <li>浏览其他小朋友的作品，点赞评论</li>
                  <li>临摹喜欢的作品继续修改</li>
                  <li>生成分享链接发给朋友</li>
                </ul>
              </div>
              <p className="text-xs text-gray-400 pt-2">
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

      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        shareLink={shareLink}
        characterName={characterName}
      />

      <PublishDialog
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        characterName={characterName}
        onConfirm={handlePublishConfirm}
      />
    </div>
  );
}
