const SCRIPT_ID = 'st-quick-menu';
const RUNTIME_SYM = Symbol.for('st-quick-menu-runtime');
const LOADER_SYM = Symbol.for('st-quick-menu-loader');
const STORAGE_KEY = 'st_quick_menu_prefs_v1';

// Built-in catalog: ONLY script-native features that do NOT exist in Hamburger, Wand, or Message More bar.
// Third-party extension integrations belong in user "自定义 -> 添加 JS 代码".
const BUILTIN_ITEMS = [
  // Quick view & swipe/generation controls
  {
    id: 'fullscreen',
    label: '全屏模式',
    shortLabel: '全屏',
    icon: 'fa-solid fa-expand',
    scope: 'global',
    category: 'quick',
  },
  {
    id: 'swipeLeft',
    label: '上一条回复',
    shortLabel: '上条',
    icon: 'fa-solid fa-chevron-left',
    scope: 'latestAi',
    category: 'quick',
  },
  {
    id: 'swipeRight',
    label: '下一条回复',
    shortLabel: '滑动',
    icon: 'fa-solid fa-chevron-right',
    scope: 'latestAi',
    category: 'quick',
  },
  {
    id: 'startGen',
    label: '开始生成',
    shortLabel: '开始',
    icon: 'fa-solid fa-play',
    scope: 'global',
    category: 'quick',
  },
  {
    id: 'stopGen',
    label: '暂停生成',
    shortLabel: '暂停',
    icon: 'fa-solid fa-stop',
    scope: 'global',
    category: 'quick',
  },

  // Script-exclusive enhanced tools
  {
    id: 'editSegmented',
    label: '分段编辑',
    shortLabel: '分段',
    icon: 'fa-solid fa-bars-staggered',
    scope: 'message',
    category: 'tools',
  },
  {
    id: 'editFull',
    label: '全文编辑',
    shortLabel: '全文',
    icon: 'fa-solid fa-file-pen',
    scope: 'message',
    category: 'tools',
  },
  {
    id: 'deleteMessage',
    label: '删除当前消息',
    shortLabel: '删除',
    icon: 'fa-regular fa-trash-can',
    scope: 'message',
    category: 'tools',
    isDanger: true,
  },
];

const BUILTIN_MAP = Object.fromEntries(BUILTIN_ITEMS.map((item) => [item.id, item]));

const CATEGORY_LABELS = {
  quick: '快捷视图与回复切换',
  tools: '增强编辑与删除',
};

const MENU_THEME_PRESETS = [
  {
    id: 'auto',
    name: '跟随酒馆',
    swatchBg: 'linear-gradient(135deg, #2b2e3a 50%, #f5f6fa 50%)',
    swatchBorder: 'rgba(140, 145, 160, 0.55)',
    vars: null,
  },
  {
    id: 'graphite',
    name: '曜石深灰',
    swatchBg: '#22242c',
    swatchBorder: 'rgba(255, 255, 255, 0.24)',
    vars: {
      bg: 'rgba(34, 36, 44, 0.96)',
      panelBg: 'rgba(30, 32, 40, 0.98)',
      fg: '#eceef4',
      border: 'rgba(255, 255, 255, 0.14)',
      accent: '#5b9eff',
      inputBg: 'rgba(18, 20, 26, 0.9)',
      shadow: '0 14px 38px rgba(0, 0, 0, 0.42), 0 3px 10px rgba(0, 0, 0, 0.24)',
    },
  },
  {
    id: 'paper',
    name: '柔白亮色',
    swatchBg: '#f8f9fc',
    swatchBorder: 'rgba(24, 28, 38, 0.22)',
    vars: {
      bg: 'rgba(250, 251, 254, 0.96)',
      panelBg: 'rgba(252, 252, 255, 0.98)',
      fg: '#1f2430',
      border: 'rgba(24, 30, 46, 0.14)',
      accent: '#3b82f6',
      inputBg: 'rgba(238, 241, 247, 0.92)',
      shadow: '0 12px 34px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.08)',
    },
  },
  {
    id: 'warm-cream',
    name: '羊皮暖纸',
    swatchBg: '#f4ede1',
    swatchBorder: 'rgba(110, 86, 56, 0.26)',
    vars: {
      bg: 'rgba(246, 240, 229, 0.97)',
      panelBg: 'rgba(248, 243, 234, 0.98)',
      fg: '#33291f',
      border: 'rgba(105, 82, 54, 0.18)',
      accent: '#b87433',
      inputBg: 'rgba(236, 228, 214, 0.92)',
      shadow: '0 12px 32px rgba(68, 48, 24, 0.16), 0 2px 8px rgba(68, 48, 24, 0.08)',
    },
  },
  {
    id: 'midnight',
    name: '午夜深蓝',
    swatchBg: '#171f2e',
    swatchBorder: 'rgba(130, 175, 255, 0.3)',
    vars: {
      bg: 'rgba(23, 31, 46, 0.96)',
      panelBg: 'rgba(20, 27, 41, 0.98)',
      fg: '#e4ecf8',
      border: 'rgba(148, 184, 245, 0.18)',
      accent: '#60a5fa',
      inputBg: 'rgba(14, 20, 32, 0.9)',
      shadow: '0 14px 38px rgba(4, 10, 24, 0.48), 0 3px 10px rgba(4, 10, 24, 0.28)',
    },
  },
  {
    id: 'rose-mist',
    name: '暮粉微光',
    swatchBg: '#fbf1f4',
    swatchBorder: 'rgba(176, 98, 122, 0.26)',
    vars: {
      bg: 'rgba(252, 243, 246, 0.96)',
      panelBg: 'rgba(253, 246, 248, 0.98)',
      fg: '#3b242c',
      border: 'rgba(168, 92, 118, 0.18)',
      accent: '#d46385',
      inputBg: 'rgba(245, 232, 237, 0.92)',
      shadow: '0 12px 32px rgba(102, 42, 64, 0.14), 0 2px 8px rgba(102, 42, 64, 0.07)',
    },
  },
  {
    id: 'forest-dark',
    name: '幽林墨绿',
    swatchBg: '#192420',
    swatchBorder: 'rgba(116, 198, 162, 0.28)',
    vars: {
      bg: 'rgba(25, 36, 32, 0.96)',
      panelBg: 'rgba(22, 32, 28, 0.98)',
      fg: '#e4efe9',
      border: 'rgba(130, 204, 168, 0.18)',
      accent: '#49b885',
      inputBg: 'rgba(15, 24, 21, 0.9)',
      shadow: '0 14px 38px rgba(4, 16, 12, 0.46), 0 3px 10px rgba(4, 16, 12, 0.26)',
    },
  },
];

const MENU_THEME_MAP = Object.fromEntries(MENU_THEME_PRESETS.map((t) => [t.id, t]));

const ICON_PRESETS = [
  'fa-solid fa-bolt',
  'fa-solid fa-star',
  'fa-solid fa-heart',
  'fa-solid fa-bookmark',
  'fa-solid fa-pen',
  'fa-solid fa-file-pen',
  'fa-solid fa-bars-staggered',
  'fa-solid fa-copy',
  'fa-regular fa-eye',
  'fa-regular fa-eye-slash',
  'fa-regular fa-trash-can',
  'fa-solid fa-rotate-right',
  'fa-solid fa-play',
  'fa-solid fa-stop',
  'fa-solid fa-chevron-left',
  'fa-solid fa-chevron-right',
  'fa-solid fa-expand',
  'fa-solid fa-compress',
  'fa-solid fa-code-branch',
  'fa-solid fa-flag',
  'fa-solid fa-comments',
  'fa-solid fa-clock-rotate-left',
  'fa-solid fa-list-check',
  'fa-solid fa-wand-magic-sparkles',
  'fa-solid fa-plug',
  'fa-solid fa-palette',
  'fa-solid fa-image',
  'fa-solid fa-language',
  'fa-solid fa-magnifying-glass',
  'fa-solid fa-code',
  'fa-solid fa-terminal',
  'fa-solid fa-sliders',
  'fa-solid fa-gear',
  'fa-solid fa-book-open',
  'fa-solid fa-puzzle-piece',
  'fa-solid fa-cube',
];
