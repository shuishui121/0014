## 1. 架构设计

纯前端单页应用，所有绘制和交互均在浏览器端完成，无需后端服务。

```mermaid
graph TD
    A["React 组件层"] --> B["状态管理层 (Zustand)"]
    B --> C["SVG 渲染层"]
    A --> D["交互控制层"]
    D --> C
    C --> E["导出工具层"]
    E --> F["SVG 导出"]
    E --> G["PNG 导出 (Canvas)"]
    E --> H["打印页生成"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite
- **样式方案**：TailwindCSS@3
- **状态管理**：Zustand
- **图标库**：lucide-react
- **核心技术**：原生 SVG + 鼠标/触摸事件
- **无后端**：纯前端应用，所有功能浏览器端完成

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 脸谱编辑器主页 |

单页应用，使用状态切换而非路由切换打印预览。

## 4. 数据模型

### 4.1 脸谱状态

```typescript
interface FaceRegionColors {
  forehead: string;
  leftEyeSocket: string;
  rightEyeSocket: string;
  leftCheek: string;
  rightCheek: string;
  mouth: string;
  eyebrowPattern: string;
}

interface PatternItem {
  id: string;
  type: 'yuanbao' | 'taiji' | 'flame' | 'bat';
  x: number;
  y: number;
  scale: number;
  rotation: number;
  color: string;
}

interface FaceState {
  roleType: 'sheng' | 'dan' | 'jing' | 'chou';
  colorScheme: string;
  regions: FaceRegionColors;
  patterns: PatternItem[];
  characterName: string;
  roleDescription: string;
}
```

### 4.2 经典配色数据

```typescript
interface ColorScheme {
  id: string;
  name: string;
  character: string;
  description: string;
  regions: FaceRegionColors;
}

interface RoleTemplates {
  id: string;
  name: string;
  description: string;
  colorSchemes: ColorScheme[];
}
```

## 5. 模块划分

### 5.1 组件目录结构

```
src/
├── components/
│   ├── Editor/
│   │   ├── ToolPanel.tsx        # 左侧工具面板
│   │   ├── RoleSelector.tsx     # 行当选择器
│   │   ├── ColorSchemeList.tsx  # 配色方案列表
│   │   ├── RegionColorPicker.tsx # 分区颜色选择
│   │   ├── PatternLibrary.tsx   # 纹样库
│   │   └── ExportButtons.tsx    # 导出按钮组
│   ├── Canvas/
│   │   ├── FaceCanvas.tsx       # 脸谱画布
│   │   ├── FaceShape.tsx        # 脸型SVG组件
│   │   ├── FaceRegions.tsx      # 分区SVG组件
│   │   ├── PatternItem.tsx      # 可拖拽纹样
│   │   └── patterns/            # 纹样SVG组件
│   │       ├── YuanbaoPattern.tsx
│   │       ├── TaijiPattern.tsx
│   │       ├── FlamePattern.tsx
│   │       └── BatPattern.tsx
│   └── PrintPreview.tsx         # 打印预览模态框
├── hooks/
│   ├── useDrag.ts               # 拖拽hook
│   └── useExport.ts             # 导出功能hook
├── store/
│   └── useFaceStore.ts          # Zustand状态管理
├── data/
│   ├── colorSchemes.ts          # 经典配色数据
│   └── roleTemplates.ts         # 行当模板数据
└── utils/
    ├── svgExport.ts             # SVG导出工具
    ├── pngExport.ts             # PNG导出工具
    └── colorUtils.ts            # 颜色工具函数
```

## 6. 关键技术实现

### 6.1 SVG绘制策略
- 脸谱各区域使用独立的SVG path元素，便于单独着色
- 使用SVG defs定义复用的渐变和图案
- viewBox使用0 0 400 500的坐标系，便于计算

### 6.2 拖拽交互
- 同时支持mousedown/mousemove/mouseup和touchstart/touchmove/touchend事件
- 使用requestAnimationFrame优化渲染性能
- 纹样缩放使用角落手柄，保持宽高比

### 6.3 导出功能
- **SVG导出**：序列化SVG DOM节点，添加XML声明，Blob下载
- **PNG导出**：SVG转Canvas（使用Image + drawImage），再toDataURL下载
- 确保导出图片为透明背景

### 6.4 打印页生成
- 使用window.print()配合@media print样式
- A4尺寸：210mm × 297mm
- 包含角色名称、行当说明、脸谱大图三个区域
