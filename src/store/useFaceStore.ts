import { create } from 'zustand';
import type { FaceState, RoleType, PatternItem, PatternType, FaceRegionColors } from '@/types/face';
import { getRoleTemplate, getColorScheme } from '@/data/roleTemplates';

interface FaceStore extends FaceState {
  setRoleType: (roleType: RoleType) => void;
  setColorScheme: (schemeId: string) => void;
  setRegionColor: (region: keyof FaceRegionColors, color: string) => void;
  addPattern: (type: PatternType) => void;
  updatePattern: (id: string, updates: Partial<PatternItem>) => void;
  removePattern: (id: string) => void;
  setCharacterName: (name: string) => void;
  setRoleDescription: (desc: string) => void;
  resetFace: () => void;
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
      id: `${type}-${Date.now()}`,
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
    });
  },
}));
