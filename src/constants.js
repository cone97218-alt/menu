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
  {
    id: 'manageMessages',
    label: '批量管理消息',
    shortLabel: '管理',
    icon: 'fa-solid fa-list-check',
    scope: 'global',
    category: 'tools',
  },
];

const BUILTIN_MAP = Object.fromEntries(BUILTIN_ITEMS.map((item) => [item.id, item]));

const CATEGORY_LABELS = {
  quick: '快捷视图与回复切换',
  tools: '增强编辑与管理工具',
};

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
