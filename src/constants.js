const SCRIPT_ID = 'st-quick-menu';
const RUNTIME_SYM = Symbol.for('st-quick-menu-runtime');
const LOADER_SYM = Symbol.for('st-quick-menu-loader');
const STORAGE_KEY = 'st_quick_menu_prefs_v1';

// Built-in menu items catalog: ONLY features NOT present in ST's native Hamburger (#options) or Wand (#extensionsMenu).
// Hamburger/Wand items are managed cleanly in the "原生精简" tab to guarantee zero overlap.
// scope: 'message' (needs .mes), 'latestAi' (needs .mes.last_mes and !is_user), 'global' (works anywhere)
const BUILTIN_ITEMS = [
  // Message actions & editing
  {
    id: 'editSegmented',
    label: '分段编辑',
    shortLabel: '分段',
    icon: 'fa-solid fa-bars-staggered',
    scope: 'message',
    category: 'native-mes',
  },
  {
    id: 'editFull',
    label: '全文编辑',
    shortLabel: '全文',
    icon: 'fa-solid fa-file-pen',
    scope: 'message',
    category: 'native-mes',
  },
  {
    id: 'copyMessage',
    label: '复制消息',
    shortLabel: '复制',
    icon: 'fa-regular fa-copy',
    scope: 'message',
    category: 'native-mes',
  },
  {
    id: 'toggleHide',
    label: '隐藏/显示消息',
    shortLabel: '隐藏',
    icon: 'fa-regular fa-eye-slash',
    scope: 'message',
    category: 'native-mes',
  },
  {
    id: 'deleteMessage',
    label: '删除消息',
    shortLabel: '删除',
    icon: 'fa-regular fa-trash-can',
    scope: 'message',
    category: 'native-mes',
    isDanger: true,
  },
  {
    id: 'createBranch',
    label: '创建分支',
    shortLabel: '分支',
    icon: 'fa-solid fa-code-branch',
    scope: 'message',
    category: 'native-mes',
  },
  {
    id: 'createCheckpoint',
    label: '创建检查点',
    shortLabel: '检查点',
    icon: 'fa-solid fa-flag',
    scope: 'message',
    category: 'native-mes',
  },
  {
    id: 'manageMessages',
    label: '批量管理消息',
    shortLabel: '管理',
    icon: 'fa-solid fa-list-check',
    scope: 'global',
    category: 'native-mes',
  },

  // Generation & swipe controls (not in Hamburger)
  {
    id: 'startGen',
    label: '开始生成',
    shortLabel: '开始',
    icon: 'fa-solid fa-play',
    scope: 'global',
    category: 'native-gen',
  },
  {
    id: 'stopGen',
    label: '暂停生成',
    shortLabel: '暂停',
    icon: 'fa-solid fa-stop',
    scope: 'global',
    category: 'native-gen',
  },
  {
    id: 'swipeLeft',
    label: '上一条回复',
    shortLabel: '上条',
    icon: 'fa-solid fa-chevron-left',
    scope: 'latestAi',
    category: 'native-gen',
  },
  {
    id: 'swipeRight',
    label: '下一条回复',
    shortLabel: '滑动',
    icon: 'fa-solid fa-chevron-right',
    scope: 'latestAi',
    category: 'native-gen',
  },

  // View & message-bound extension shortcuts (not in Hamburger/Wand)
  {
    id: 'fullscreen',
    label: '全屏模式',
    shortLabel: '全屏',
    icon: 'fa-solid fa-expand',
    scope: 'global',
    category: 'preset-ext',
  },
  {
    id: 'extApi',
    label: 'API 配置管理器',
    shortLabel: 'API',
    icon: 'fa-solid fa-plug',
    scope: 'global',
    category: 'preset-ext',
  },
  {
    id: 'extPurifierDiff',
    label: '净化前文对比',
    shortLabel: '前文',
    icon: 'fa-solid fa-eye',
    scope: 'message',
    category: 'preset-ext',
  },
  {
    id: 'extImageTag',
    label: '生成生图 Tag (柏宝绘)',
    shortLabel: '生图',
    icon: 'fa-solid fa-palette',
    scope: 'message',
    category: 'preset-ext',
  },
];

const BUILTIN_MAP = Object.fromEntries(BUILTIN_ITEMS.map((item) => [item.id, item]));

const CATEGORY_LABELS = {
  'native-mes': '消息操作与编辑',
  'native-gen': '生成与回复切换',
  'preset-ext': '视图与楼层扩展',
};

const ICON_PRESETS = [
  'fa-solid fa-bolt',
  'fa-solid fa-wand-magic-sparkles',
  'fa-solid fa-puzzle-piece',
  'fa-solid fa-terminal',
  'fa-solid fa-star',
  'fa-solid fa-bookmark',
  'fa-solid fa-book-open',
  'fa-solid fa-image',
  'fa-solid fa-palette',
  'fa-solid fa-sliders',
  'fa-solid fa-gear',
  'fa-solid fa-magnifying-glass',
  'fa-solid fa-comment-dots',
  'fa-solid fa-paper-plane',
  'fa-solid fa-layer-group',
  'fa-solid fa-cube',
];
