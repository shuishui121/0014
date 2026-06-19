import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Clock, Sparkles, Filter, Palette } from 'lucide-react';
import { useFaceStore } from '@/store/useFaceStore';
import type { RoleType, SortType, Work } from '@/types/face';
import { getRoleTemplate } from '@/data/roleTemplates';
import WorkCard from '@/components/Community/WorkCard';
import WorkDetailDialog from '@/components/Community/WorkDetailDialog';

type RoleFilter = 'all' | RoleType;

const roleFilterOptions: { value: RoleFilter; label: string; icon: string }[] = [
  { value: 'all', label: '全部', icon: '🎭' },
  { value: 'sheng', label: '生行', icon: '🎭' },
  { value: 'dan', label: '旦行', icon: '👩' },
  { value: 'jing', label: '净行', icon: '👹' },
  { value: 'chou', label: '丑行', icon: '🤡' },
];

const sortOptions: { value: SortType; label: string; icon: typeof Flame }[] = [
  { value: 'latest', label: '最新', icon: Clock },
  { value: 'hottest', label: '最热', icon: Flame },
];

export default function Community() {
  const navigate = useNavigate();
  const {
    works,
    likedIds,
    likeWork,
    addComment,
    importWork,
    clearCopiedFrom,
  } = useFaceStore();

  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [sortType, setSortType] = useState<SortType>('latest');
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);

  const filteredAndSortedWorks = useMemo(() => {
    let result = [...works];

    if (roleFilter !== 'all') {
      result = result.filter((w) => w.roleType === roleFilter);
    }

    if (sortType === 'hottest') {
      result.sort((a, b) => {
        const aScore = a.likes.length * 3 + a.comments.length * 2;
        const bScore = b.likes.length * 3 + b.comments.length * 2;
        if (bScore !== aScore) return bScore - aScore;
        return b.createdAt - a.createdAt;
      });
    } else {
      result.sort((a, b) => b.createdAt - a.createdAt);
    }

    return result;
  }, [works, roleFilter, sortType]);

  const handleLike = (workId: string) => {
    likeWork(workId);
  };

  const handleCopy = (work: Work) => {
    clearCopiedFrom();
    importWork(work);
    navigate('/');
  };

  const handleComment = (workId: string, content: string) => {
    addComment(workId, content);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-red-50 to-orange-50">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-red-100">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="p-2 hover:bg-red-50 rounded-lg transition-colors text-gray-600"
              >
                <ArrowLeft size={20} />
              </button>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎨</span>
                <h1 className="text-lg font-bold bg-gradient-to-r from-red-600 to-amber-600 bg-clip-text text-transparent">
                  作品广场
                </h1>
              </div>
            </div>

            <div className="text-sm text-gray-500 flex items-center gap-1">
              <Sparkles size={14} className="text-amber-500" />
              <span>{works.length} 个作品</span>
            </div>
          </div>

          <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Filter size={14} className="text-gray-400 flex-shrink-0" />
              {roleFilterOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setRoleFilter(opt.value)}
                  className={`
                    px-3 py-1.5 rounded-full text-xs font-medium transition-all
                    ${roleFilter === opt.value
                      ? 'bg-gradient-to-r from-red-500 to-amber-500 text-white shadow-sm'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }
                  `}
                >
                  <span className="mr-1">{opt.icon}</span>
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 sm:ml-auto">
              <Palette size={14} className="text-gray-400 flex-shrink-0" />
              <div className="flex bg-white rounded-full p-0.5 border border-gray-200">
                {sortOptions.map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setSortType(opt.value)}
                      className={`
                        flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-all
                        ${sortType === opt.value
                          ? 'bg-amber-50 text-amber-700'
                          : 'text-gray-500 hover:text-gray-700'
                        }
                      `}
                    >
                      <Icon size={12} />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {roleFilter !== 'all' && (
            <div className="mt-3 bg-red-50 border border-red-100 rounded-lg px-3 py-2 text-xs text-red-700">
              <span className="font-medium">{getRoleTemplate(roleFilter).name}</span>
              <span className="mx-1 text-red-300">·</span>
              <span>{getRoleTemplate(roleFilter).description}</span>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {filteredAndSortedWorks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Palette size={60} className="mb-4 opacity-40" />
            <p className="text-lg font-medium">还没有作品呢~</p>
            <p className="text-sm mt-1">快去创作并发布第一个作品吧！</p>
            <button
              onClick={() => navigate('/')}
              className="mt-6 px-6 py-2.5 bg-gradient-to-r from-red-500 to-amber-500 text-white rounded-full font-medium hover:from-red-600 hover:to-amber-600 transition-all shadow-md"
            >
              去创作
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredAndSortedWorks.map((work) => (
              <div key={work.id} className="break-inside-avoid">
                <WorkCard
                  work={work}
                  isLiked={likedIds.includes(work.id)}
                  onLike={() => handleLike(work.id)}
                  onCopy={() => handleCopy(work)}
                  onOpenDetail={() => setSelectedWork(work)}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      <WorkDetailDialog
        work={selectedWork}
        isLiked={selectedWork ? likedIds.includes(selectedWork.id) : false}
        onClose={() => setSelectedWork(null)}
        onLike={() => selectedWork && handleLike(selectedWork.id)}
        onComment={(content) => selectedWork && handleComment(selectedWork.id, content)}
        onCopy={() => {
          if (selectedWork) {
            const work = selectedWork;
            setSelectedWork(null);
            handleCopy(work);
          }
        }}
      />
    </div>
  );
}
