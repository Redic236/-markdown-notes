# Markdown 笔记

一款轻量级本地 Markdown 笔记工具，React 18 + TypeScript + Vite + Tailwind CSS 4 构建，数据全部存储于浏览器 LocalStorage。

**在线体验**：https://markdown-notes-nine.vercel.app/

## 特性

- **实时预览** — 左编辑右预览，`useDeferredValue` 保证大文档下输入跟手
- **代码高亮** — 按需懒加载 20+ 语言（JS/TS/Python/Go/Rust/Java 等）
- **面板布局** — 侧栏 / 编辑器 / 预览均可拖拽调整宽度或折叠
- **编辑模式** — 编辑 / 分栏 / 阅读 三档切换（Ctrl+Shift+1/2/3）
- **主题** — 亮色 / 暗色（跟随系统可切换）、5 款编辑器配色、5 款预览风格
- **笔记管理** — 标签分类、标题+内容搜索并高亮匹配、置顶、删除可撤销
- **导入导出** — 单篇 Markdown、全量 JSON 备份、浏览器打印输出 PDF
- **图片** — 粘贴 / 拖拽插入（Base64 内嵌，SVG 拒绝 + Magic Number 校验）
- **体验** — 列表键盘导航、滚动位置记忆、自动保存 + 状态指示器、快捷键面板（Ctrl+/）

## 快速开始

```bash
npm install
npm run dev
```

访问 http://localhost:5173 查看。

## 构建

```bash
npm run build
npm run preview
```

## 技术栈

| 领域 | 依赖 |
|------|------|
| UI | React 18, Tailwind CSS 4, @tailwindcss/typography |
| 构建 | Vite 5, TypeScript 5 |
| Markdown | react-markdown, remark-gfm, react-syntax-highlighter (Prism async light) |
| 工具 | uuid |

## 项目结构

```
src/
├── components/          UI 组件（Editor / Preview / NoteList / ...）
├── contexts/            NoteContext（State / Ui / Actions 三层拆分）
├── hooks/               useNotes、useTheme、usePanelLayout、useScrollMemory 等
├── utils/               storage、export、imageUpload、headingId、editorKeys
├── types/               Note、NoteAction、NoteState 类型
├── App.tsx              三栏布局 + 全局快捷键
└── main.tsx             入口
```

## 快捷键

按 **Ctrl+/** 打开完整快捷键面板。

## 数据说明

- 所有笔记存于 `localStorage` 键 `markdown-notes:v1`
- 首次加载会做 schema 校验，畸形数据静默丢弃不会崩溃
- 单次写入上限约 5MB（浏览器限制）
- 可通过 **备份 JSON** 按钮随时导出数据副本
