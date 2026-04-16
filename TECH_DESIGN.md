# Markdown 笔记应用技术架构文档

## 1. 技术栈选择

### 前端技术
- **框架**：React 18 + TypeScript 5
- **构建工具**：Vite 5
- **Markdown 解析**：react-markdown 9
- **代码高亮**：react-syntax-highlighter 15
- **样式方案**：Tailwind CSS 4
- **状态管理**：React Context API + useReducer
- **数据存储**：LocalStorage API

### 后端技术
- 无后端服务，纯前端应用

### 数据库
- 无传统数据库，使用浏览器 LocalStorage 存储数据

## 2. 项目结构

```
/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Editor/
│   │   │   ├── Editor.tsx
│   │   │   └── styles.ts
│   │   ├── Preview/
│   │   │   ├── Preview.tsx
│   │   │   └── styles.ts
│   │   ├── NoteList/
│   │   │   ├── NoteList.tsx
│   │   │   ├── NoteItem.tsx
│   │   │   └── styles.ts
│   │   ├── SearchBar/
│   │   │   ├── SearchBar.tsx
│   │   │   └── styles.ts
│   │   └── common/
│   │       ├── Button.tsx
│   │       └── Input.tsx
│   ├── contexts/
│   │   └── NoteContext.tsx
│   ├── hooks/
│   │   ├── useLocalStorage.ts
│   │   └── useNotes.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── storage.ts
│   │   └── markdown.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 3. 数据模型

### 笔记数据结构

```typescript
interface Note {
  id: string;           // 唯一标识符，使用 UUID
  title: string;        // 笔记标题
  content: string;      // Markdown 内容
  createdAt: string;    // 创建时间，ISO 格式
  updatedAt: string;    // 更新时间，ISO 格式
}
```

### 状态管理数据结构

```typescript
interface NoteState {
  notes: Note[];        // 笔记列表
  currentNoteId: string | null;  // 当前编辑的笔记 ID
  searchTerm: string;   // 搜索关键词
}

interface NoteAction {
  type: 
    | 'ADD_NOTE'
    | 'UPDATE_NOTE'
    | 'DELETE_NOTE'
    | 'SET_CURRENT_NOTE'
    | 'SET_SEARCH_TERM'
    | 'LOAD_NOTES';
  payload?: any;
}
```

## 4. 关键技术点

### 4.1 Markdown 解析与渲染
- 使用 `react-markdown` 库解析 Markdown 内容
- 配置 `rehype-highlight` 插件实现代码块语法高亮
- 自定义渲染器支持扩展 Markdown 功能

### 4.2 实时预览实现
- 使用 `useEffect` 钩子监听编辑器内容变化
- 实现防抖机制，避免频繁渲染影响性能
- 优化渲染性能，特别是对于大型笔记

### 4.3 本地存储管理
- 封装 LocalStorage 操作，提供统一的存储接口
- 实现自动保存功能，避免数据丢失
- 处理 LocalStorage 容量限制，提供错误处理机制

### 4.4 响应式设计
- 使用 Tailwind CSS 实现响应式布局
- 在小屏幕设备上调整布局，确保良好的用户体验
- 实现断点设计，适配不同屏幕尺寸

### 4.5 性能优化
- 使用 `React.memo` 优化组件渲染
- 实现虚拟列表，优化大量笔记的显示性能
- 懒加载非关键组件，提升初始加载速度

### 4.6 错误处理
- 处理 LocalStorage 读写失败的情况
- 实现笔记保存失败的提示机制
- 处理空笔记和搜索无结果的边界情况

### 4.7 代码高亮实现
- 集成 `react-syntax-highlighter` 库
- 支持多种编程语言的语法高亮
- 提供代码块复制功能

### 4.8 状态管理
- 使用 React Context API 管理全局状态
- 实现 reducer 模式处理复杂状态逻辑
- 提供状态更新的统一接口

### 4.9 路由管理
- 虽然是单页应用，但实现简单的路由逻辑
- 支持通过 URL 参数定位到特定笔记
- 实现浏览器历史记录管理

### 4.10 测试策略
- 编写单元测试，覆盖核心功能
- 实现集成测试，验证组件交互
- 进行性能测试，确保应用响应速度