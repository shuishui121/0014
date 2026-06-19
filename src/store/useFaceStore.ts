import { create } from 'zustand';
import type {
  FaceState,
  RoleType,
  PatternItem,
  PatternType,
  FaceRegionColors,
  Work,
  Comment,
  ShareConfig,
} from '@/types/face';
import { getRoleTemplate, getColorScheme } from '@/data/roleTemplates';
import {
  loadWorks,
  saveWorks,
  getLikedIds,
  saveLikedIds,
  getVisitorId,
  getCurrentNickname,
  generateShareLink,
  svgToDataUrl,
} from '@/utils/communityUtils';

interface FaceStore extends FaceState {
  works: Work[];
  likedIds: string[];
  copiedFromWork: { workId: string; author: string; characterName: string } | null;

  setRoleType: (roleType: RoleType) => void;
  setColorScheme: (schemeId: string) => void;
  setRegionColor: (region: keyof FaceRegionColors, color: string) => void;
  addPattern: (type: PatternType) => void;
  updatePattern: (id: string, updates: Partial<PatternItem>) => void;
  removePattern: (id: string) => void;
  setCharacterName: (name: string) => void;
  setRoleDescription: (desc: string) => void;
  resetFace: () => void;

  initCommunity: () => void;
  publishWork: (options?: { description?: string; svgElement?: SVGSVGElement | null }) => Work | null;
  likeWork: (workId: string) => void;
  addComment: (workId: string, content: string) => Comment | null;
  importWork: (work: Work) => void;
  importFromShareConfig: (config: ShareConfig) => void;
  generateShareLinkForCurrent: (svgElement?: SVGSVGElement | null) => string;
  clearCopiedFrom: () => void;
}

const initialRole: RoleType = 'jing';
const initialScheme = 'jing-guanyu';
const initialSchemeData = getColorScheme(initialRole, initialScheme);

export const useFaceStore = create<FaceStore>((set, get) => ({
  roleType: initialRole,
  colorSchemeId: initialScheme,
  regions: { ...initialSchemeData.regions },
  patterns: [],
  characterName: initialSchemeData.character,
  roleDescription: getRoleTemplate(initialRole).description,

  works: [],
  likedIds: [],
  copiedFromWork: null,

  setRoleType: (roleType: RoleType) => {
    const role = getRoleTemplate(roleType);
    const firstScheme = role.colorSchemes[0];
    set({
      roleType,
      colorSchemeId: firstScheme.id,
      regions: { ...firstScheme.regions },
      characterName: firstScheme.character,
      roleDescription: role.description,
      patterns: [],
      copiedFromWork: null,
    });
  },

  setColorScheme: (schemeId: string) => {
    const { roleType } = get();
    const scheme = getColorScheme(roleType, schemeId);
    set({
      colorSchemeId: schemeId,
      regions: { ...scheme.regions },
      characterName: scheme.character,
    });
  },

  setRegionColor: (region: keyof FaceRegionColors, color: string) => {
    set((state) => ({
      regions: {
        ...state.regions,
        [region]: color,
      },
    }));
  },

  addPattern: (type: PatternType) => {
    const newPattern: PatternItem = {
      id: `${type}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type,
      x: 200,
      y: 150,
      scale: 1,
      rotation: 0,
      color: '#FFD700',
    };
    set((state) => ({
      patterns: [...state.patterns, newPattern],
    }));
  },

  updatePattern: (id: string, updates: Partial<PatternItem>) => {
    set((state) => ({
      patterns: state.patterns.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
  },

  removePattern: (id: string) => {
    set((state) => ({
      patterns: state.patterns.filter((p) => p.id !== id),
    }));
  },

  setCharacterName: (name: string) => {
    set({ characterName: name });
  },

  setRoleDescription: (desc: string) => {
    set({ roleDescription: desc });
  },

  resetFace: () => {
    const { roleType, colorSchemeId } = get();
    const scheme = getColorScheme(roleType, colorSchemeId);
    set({
      regions: { ...scheme.regions },
      patterns: [],
      copiedFromWork: null,
    });
  },

  initCommunity: () => {
    const works = loadWorks();
    const likedIds = getLikedIds();
    set({ works, likedIds });
  },

  publishWork: (options?: { description?: string; svgElement?: SVGSVGElement | null }) => {
    const state = get();
    const author = getCurrentNickname();
    const previewDataUrl = options?.svgElement ? svgToDataUrl(options.svgElement) : undefined;

    const newWork: Work = {
      id: `work-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
      author,
      characterName: state.characterName || '未命名角色',
      roleType: state.roleType,
      regions: { ...state.regions },
      patterns: state.patterns.map((p) => ({ ...p })),
      likes: [],
      comments: [],
      createdAt: Date.now(),
      description: options?.description || undefined,
      previewDataUrl,
    };

    const currentWorks = [...state.works];
    currentWorks.unshift(newWork);
    const trimmed = currentWorks.slice(0, 50);
    saveWorks(trimmed);
    set({ works: trimmed });
    return newWork;
  },

  likeWork: (workId: string) => {
    const state = get();
    const visitorId = getVisitorId();
    let newLikedIds: string[];
    let workLikesUpdated = false;

    const updatedWorks = state.works.map((w) => {
      if (w.id !== workId) return w;
      const alreadyLiked = w.likes.includes(visitorId);
      if (alreadyLiked) {
        workLikesUpdated = true;
        return { ...w, likes: w.likes.filter((id) => id !== visitorId) };
      } else {
        workLikesUpdated = true;
        return { ...w, likes: [...w.likes, visitorId] };
      }
    });

    const alreadyLikedGlobal = state.likedIds.includes(workId);
    if (alreadyLikedGlobal) {
      newLikedIds = state.likedIds.filter((id) => id !== workId);
    } else {
      newLikedIds = [...state.likedIds, workId];
    }

    if (workLikesUpdated) {
      saveWorks(updatedWorks);
    }
    saveLikedIds(newLikedIds);
    set({ works: updatedWorks, likedIds: newLikedIds });
  },

  addComment: (workId: string, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return null;
    const state = get();
    const author = getCurrentNickname();
    const newComment: Comment = {
      id: `comment-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
      author,
      content: trimmed,
      createdAt: Date.now(),
    };

    const updatedWorks = state.works.map((w) => {
      if (w.id !== workId) return w;
      return { ...w, comments: [...w.comments, newComment] };
    });

    saveWorks(updatedWorks);
    set({ works: updatedWorks });
    return newComment;
  },

  importWork: (work: Work) => {
    const newPatterns = work.patterns.map((p) => ({
      ...p,
      id: `${p.type}-${Date.now()}-${Math.floor(Math.random() * 1000)}-${Math.floor(Math.random() * 1000)}`,
    }));

    set({
      roleType: work.roleType,
      colorSchemeId: 'custom',
      regions: { ...work.regions },
      patterns: newPatterns,
      characterName: work.characterName,
      roleDescription: getRoleTemplate(work.roleType).description,
      copiedFromWork: {
        workId: work.id,
        author: work.author,
        characterName: work.characterName,
      },
    });
  },

  importFromShareConfig: (config: ShareConfig) => {
    const newPatterns = config.patterns.map((p) => ({
      ...p,
      id: `${p.type}-${Date.now()}-${Math.floor(Math.random() * 1000)}-${Math.floor(Math.random() * 1000)}`,
    }));

    set({
      roleType: config.roleType,
      colorSchemeId: 'custom',
      regions: { ...config.regions },
      patterns: newPatterns,
      characterName: config.characterName,
      roleDescription: getRoleTemplate(config.roleType).description,
      copiedFromWork: config.author
        ? {
            workId: `share-${Date.now()}`,
            author: config.author,
            characterName: config.characterName,
          }
        : null,
    });
  },

  generateShareLinkForCurrent: (svgElement?: SVGSVGElement | null) => {
    const state = get();
    const config: ShareConfig = {
      roleType: state.roleType,
      regions: { ...state.regions },
      patterns: state.patterns.map((p) => ({ ...p })),
      characterName: state.characterName,
      author: getCurrentNickname(),
    };
    void svgElement;
    return generateShareLink(config);
  },

  clearCopiedFrom: () => {
    set({ copiedFromWork: null });
  },
}));
