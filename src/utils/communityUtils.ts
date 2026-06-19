import type { Work, ShareConfig, FaceRegionColors, PatternItem, RoleType, Comment } from '@/types/face';

const WORDS_STORAGE_KEY = 'opera-face-works';
const MAX_WORKS = 50;
const LIKED_STORAGE_KEY = 'opera-face-liked-ids';
const NICKNAME_STORAGE_KEY = 'opera-face-nickname';

const defaultAuthors = ['小明', '小红', '小刚', '小芳', '小强', '小丽', '小军', '小燕', '小磊', '小静'];

function getRandomAuthor(): string {
  return defaultAuthors[Math.floor(Math.random() * defaultAuthors.length)];
}

export function getCurrentNickname(): string {
  try {
    const stored = localStorage.getItem(NICKNAME_STORAGE_KEY);
    if (stored) return stored;
  } catch {
    /* storage not available */
  }
  const nickname = `小朋友${Math.floor(Math.random() * 9000) + 1000}`;
  try {
    localStorage.setItem(NICKNAME_STORAGE_KEY, nickname);
  } catch {
    /* storage not available */
  }
  return nickname;
}

export function setCurrentNickname(nickname: string): void {
  try {
    localStorage.setItem(NICKNAME_STORAGE_KEY, nickname);
  } catch {
    /* storage not available */
  }
}

export function loadWorks(): Work[] {
  try {
    const raw = localStorage.getItem(WORDS_STORAGE_KEY);
    if (!raw) return getSeedWorks();
    const parsed = JSON.parse(raw) as unknown[];
    if (!Array.isArray(parsed)) return getSeedWorks();
    const result: Work[] = [];
    for (const item of parsed) {
      const normalized = normalizeWork(item);
      if (normalized) result.push(normalized);
    }
    return result;
  } catch {
    return getSeedWorks();
  }
}

export function saveWorks(works: Work[]): void {
  try {
    const toSave = works.slice(0, MAX_WORKS);
    localStorage.setItem(WORDS_STORAGE_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.warn('保存作品失败:', e);
  }
}

interface RawComment {
  id?: unknown;
  author?: unknown;
  content?: unknown;
  createdAt?: unknown;
}

interface RawWork {
  id?: unknown;
  author?: unknown;
  characterName?: unknown;
  roleType?: unknown;
  regions?: unknown;
  patterns?: unknown;
  likes?: unknown;
  comments?: unknown;
  createdAt?: unknown;
  description?: unknown;
  previewDataUrl?: unknown;
}

function normalizeWork(raw: unknown): Work | null {
  try {
    if (!raw || typeof raw !== 'object') return null;
    const r = raw as RawWork;
    const id = String(r.id ?? `work-${Date.now()}-${Math.random()}`);
    const author = String(r.author ?? getRandomAuthor());
    const characterName = String(r.characterName ?? '未命名角色');
    const roleTypeRaw = r.roleType;
    const roleType = (['sheng', 'dan', 'jing', 'chou'].includes(roleTypeRaw as RoleType)
      ? (roleTypeRaw as RoleType)
      : 'jing') as RoleType;
    const regions = normalizeRegions(r.regions);
    const patterns = normalizePatterns(r.patterns);
    const likesRaw = r.likes;
    const likes: string[] = Array.isArray(likesRaw) ? likesRaw.map((l) => String(l)) : [];
    const commentsRaw = r.comments;
    const comments: Comment[] = [];
    if (Array.isArray(commentsRaw)) {
      for (const cRaw of commentsRaw) {
        if (!cRaw || typeof cRaw !== 'object') continue;
        const c = cRaw as RawComment;
        const content = String(c.content ?? '');
        if (!content) continue;
        comments.push({
          id: String(c.id ?? `comment-${Date.now()}-${Math.random()}`),
          author: String(c.author ?? '匿名'),
          content,
          createdAt: Number(c.createdAt) || Date.now(),
        });
      }
    }
    const createdAt = Number(r.createdAt) || Date.now();
    const description = r.description ? String(r.description) : undefined;
    const previewDataUrl = r.previewDataUrl ? String(r.previewDataUrl) : undefined;
    return {
      id,
      author,
      characterName,
      roleType,
      regions,
      patterns,
      likes,
      comments,
      createdAt,
      description,
      previewDataUrl,
    };
  } catch {
    return null;
  }
}

const DEFAULT_REGIONS: FaceRegionColors = {
  faceBase: '#F5DEB3',
  forehead: '#F5DEB3',
  leftEyeSocket: '#1A1A1A',
  rightEyeSocket: '#1A1A1A',
  leftCheek: '#F5DEB3',
  rightCheek: '#F5DEB3',
  mouth: '#8B0000',
  eyebrowPattern: '#1A1A1A',
};

interface RawRegions {
  faceBase?: unknown;
  forehead?: unknown;
  leftEyeSocket?: unknown;
  rightEyeSocket?: unknown;
  leftCheek?: unknown;
  rightCheek?: unknown;
  mouth?: unknown;
  eyebrowPattern?: unknown;
}

function normalizeRegions(raw: unknown): FaceRegionColors {
  const result: FaceRegionColors = { ...DEFAULT_REGIONS };
  if (!raw || typeof raw !== 'object') return result;
  const r = raw as RawRegions;
  const keys = Object.keys(DEFAULT_REGIONS) as (keyof FaceRegionColors)[];
  for (const key of keys) {
    const val = r[key];
    if (typeof val === 'string' && /^#[0-9A-Fa-f]{6}$/.test(val)) {
      result[key] = val;
    }
  }
  return result;
}

const VALID_PATTERN_TYPES = ['yuanbao', 'taiji', 'flame', 'bat'] as const;

interface RawPattern {
  id?: unknown;
  type?: unknown;
  x?: unknown;
  y?: unknown;
  scale?: unknown;
  rotation?: unknown;
  color?: unknown;
}

function normalizePatterns(raw: unknown): PatternItem[] {
  if (!Array.isArray(raw)) return [];
  const result: PatternItem[] = [];
  for (const pRaw of raw) {
    if (!pRaw || typeof pRaw !== 'object') continue;
    const p = pRaw as RawPattern;
    const type = VALID_PATTERN_TYPES.includes(p.type as (typeof VALID_PATTERN_TYPES)[number])
      ? (p.type as PatternItem['type'])
      : null;
    if (!type) continue;
    const color = typeof p.color === 'string' && /^#[0-9A-Fa-f]{6}$/.test(p.color) ? p.color : '#FFD700';
    result.push({
      id: String(p.id ?? `${type}-${Date.now()}-${Math.random()}`),
      type,
      x: Number(p.x) || 200,
      y: Number(p.y) || 150,
      scale: Number(p.scale) || 1,
      rotation: Number(p.rotation) || 0,
      color,
    });
  }
  return result;
}

function getSeedWorks(): Work[] {
  const now = Date.now();
  const seeds: Work[] = [
    {
      id: 'seed-1',
      author: '戏曲老师',
      characterName: '关羽',
      roleType: 'jing',
      regions: {
        faceBase: '#C41E3A',
        forehead: '#C41E3A',
        leftEyeSocket: '#0D0D0D',
        rightEyeSocket: '#0D0D0D',
        leftCheek: '#C41E3A',
        rightCheek: '#C41E3A',
        mouth: '#0D0D0D',
        eyebrowPattern: '#0D0D0D',
      },
      patterns: [
        {
          id: 'seed-p1',
          type: 'taiji',
          x: 200,
          y: 110,
          scale: 0.6,
          rotation: 0,
          color: '#FFD700',
        },
      ],
      likes: ['user-1', 'user-2', 'user-3'],
      comments: [
        { id: 'c1', author: '小明', content: '太威武了！', createdAt: now - 86400000 },
        { id: 'c2', author: '小红', content: '我也要画关羽！', createdAt: now - 43200000 },
      ],
      createdAt: now - 172800000,
      description: '忠义仁勇的红脸关公，小朋友们可以参考这个经典配色哦！',
    },
    {
      id: 'seed-2',
      author: '小芳',
      characterName: '红娘',
      roleType: 'dan',
      regions: {
        faceBase: '#FFF0F5',
        forehead: '#FFF0F5',
        leftEyeSocket: '#0D0D0D',
        rightEyeSocket: '#0D0D0D',
        leftCheek: '#FF69B4',
        rightCheek: '#FF69B4',
        mouth: '#FF1493',
        eyebrowPattern: '#0D0D0D',
      },
      patterns: [
        {
          id: 'seed-p2',
          type: 'yuanbao',
          x: 200,
          y: 420,
          scale: 0.5,
          rotation: 0,
          color: '#FFD700',
        },
      ],
      likes: ['user-1'],
      comments: [
        { id: 'c3', author: '小丽', content: '好可爱的花旦！', createdAt: now - 50000000 },
      ],
      createdAt: now - 100000000,
      description: '活泼俏皮的小花旦，粉色腮红超好看~',
    },
    {
      id: 'seed-3',
      author: '小刚',
      characterName: '包拯',
      roleType: 'jing',
      regions: {
        faceBase: '#1A1A1A',
        forehead: '#1A1A1A',
        leftEyeSocket: '#FFFFFF',
        rightEyeSocket: '#FFFFFF',
        leftCheek: '#1A1A1A',
        rightCheek: '#1A1A1A',
        mouth: '#8B0000',
        eyebrowPattern: '#FFFFFF',
      },
      patterns: [
        {
          id: 'seed-p3',
          type: 'bat',
          x: 200,
          y: 100,
          scale: 0.7,
          rotation: 0,
          color: '#FFFFFF',
        },
      ],
      likes: ['user-4', 'user-5'],
      comments: [],
      createdAt: now - 60000000,
      description: '铁面无私包青天！',
    },
    {
      id: 'seed-4',
      author: '小军',
      characterName: '诸葛亮',
      roleType: 'sheng',
      regions: {
        faceBase: '#F5DEB3',
        forehead: '#F5DEB3',
        leftEyeSocket: '#1A1A1A',
        rightEyeSocket: '#1A1A1A',
        leftCheek: '#DEB887',
        rightCheek: '#DEB887',
        mouth: '#8B0000',
        eyebrowPattern: '#1A1A1A',
      },
      patterns: [],
      likes: [],
      comments: [
        { id: 'c4', author: '小燕', content: '军师好帅！', createdAt: now - 20000000 },
      ],
      createdAt: now - 30000000,
      description: '智慧的化身~',
    },
    {
      id: 'seed-5',
      author: '小磊',
      characterName: '时迁',
      roleType: 'chou',
      regions: {
        faceBase: '#FFDAB9',
        forehead: '#FFDAB9',
        leftEyeSocket: '#0D0D0D',
        rightEyeSocket: '#0D0D0D',
        leftCheek: '#FFDAB9',
        rightCheek: '#FFDAB9',
        mouth: '#A52A2A',
        eyebrowPattern: '#0D0D0D',
      },
      patterns: [
        {
          id: 'seed-p5',
          type: 'flame',
          x: 200,
          y: 380,
          scale: 0.5,
          rotation: 0,
          color: '#FF4500',
        },
      ],
      likes: ['user-6', 'user-7', 'user-8', 'user-9'],
      comments: [
        { id: 'c5', author: '小静', content: '丑角也很酷！', createdAt: now - 10000000 },
      ],
      createdAt: now - 15000000,
      description: '梁上君子时迁~',
    },
  ];
  try {
    localStorage.setItem(WORDS_STORAGE_KEY, JSON.stringify(seeds));
  } catch {
    /* storage not available */
  }
  return seeds;
}

export function getLikedIds(): string[] {
  try {
    const raw = localStorage.getItem(LIKED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.map((l) => String(l)) : [];
  } catch {
    return [];
  }
}

export function saveLikedIds(ids: string[]): void {
  try {
    localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* storage not available */
  }
}

export function getVisitorId(): string {
  const key = 'opera-face-visitor-id';
  try {
    const stored = localStorage.getItem(key);
    if (stored) return stored;
  } catch {
    /* storage not available */
  }
  const id = `visitor-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  try {
    localStorage.setItem(key, id);
  } catch {
    /* storage not available */
  }
  return id;
}

export function encodeShareConfig(config: ShareConfig): string {
  try {
    const jsonStr = JSON.stringify(config);
    const encoded = btoa(unescape(encodeURIComponent(jsonStr)));
    return encoded;
  } catch (e) {
    console.error('编码分享配置失败:', e);
    return '';
  }
}

export function decodeShareConfig(encoded: string): ShareConfig | null {
  try {
    const jsonStr = decodeURIComponent(escape(atob(encoded)));
    const parsed = JSON.parse(jsonStr) as unknown;
    if (!parsed || typeof parsed !== 'object') return null;
    const p = parsed as RawWork;
    return {
      roleType: (['sheng', 'dan', 'jing', 'chou'].includes(p.roleType as RoleType)
        ? (p.roleType as RoleType)
        : 'jing') as RoleType,
      regions: normalizeRegions(p.regions),
      patterns: normalizePatterns(p.patterns),
      characterName: String(p.characterName ?? '未命名角色'),
      author: p.author ? String(p.author) : undefined,
    };
  } catch (e) {
    console.error('解码分享配置失败:', e);
    return null;
  }
}

export function generateShareLink(config: ShareConfig): string {
  const encoded = encodeShareConfig(config);
  if (!encoded) return '';
  const base = window.location.origin + window.location.pathname;
  return `${base}#share=${encoded}`;
}

export function parseShareLinkFromHash(): ShareConfig | null {
  const hash = window.location.hash;
  const match = hash.match(/share=([^&]+)/);
  if (!match) return null;
  return decodeShareConfig(match[1]);
}

export function clearShareHash(): void {
  if (window.location.hash.includes('share=')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

export function svgToDataUrl(svgElement: SVGSVGElement): string {
  try {
    const cloned = svgElement.cloneNode(true) as SVGSVGElement;
    cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const svgData = new XMLSerializer().serializeToString(cloned);
    const base64 = btoa(unescape(encodeURIComponent(svgData)));
    return `data:image/svg+xml;base64,${base64}`;
  } catch {
    return '';
  }
}
