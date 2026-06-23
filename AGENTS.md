# AGENTS.md

## 项目概况

基于 Tiptap 构建的框架无关富文本编辑器库，使用原生 TypeScript/DOM API 封装完整 UI（工具栏、弹窗、面板），通过 `createEditor()` 工厂函数在指定 DOM 容器中创建开箱即用的编辑器。支持 Light/Dark 主题、中文优先国际化、StarterKit 全功能 + wangEditor 功能全集。

## 工程结构

```
src/
├── index.ts                      # 入口，导出 createEditor、类型
├── createEditor.ts               # 工厂函数，创建完整编辑器实例（EditorCore + Toolbar + Theme + i18n）
├── editor/
│   ├── EditorCore.ts             # 封装 @tiptap/core Editor，管理扩展注册与生命周期
│   └── extensions.ts            # 扩展预设配置（StarterKit + 所有补充扩展）
├── toolbar/
│   ├── Toolbar.ts                # 工具栏容器，DOM 渲染引擎
│   ├── menu-items/
│   │   ├── index.ts              # 菜单项注册表（统一管理、排序、分组）
│   │   ├── BaseMenuItem.ts       # 菜单项基类（DOM 渲染、事件绑定、active 状态）
│   │   ├── BoldMenu.ts           # 加粗
│   │   ├── ItalicMenu.ts         # 斜体
│   │   ├── UnderlineMenu.ts      # 下划线
│   │   ├── StrikeMenu.ts         # 删除线
│   │   ├── CodeMenu.ts           # 行内代码
│   │   ├── HeadingMenu.ts        # 标题下拉（1-6级）
│   │   ├── FontSizeMenu.ts       # 字号下拉
│   │   ├── FontFamilyMenu.ts     # 字体下拉
│   │   ├── ColorMenu.ts          # 文字颜色
│   │   ├── HighlightMenu.ts      # 背景色
│   │   ├── TextAlignMenu.ts      # 对齐（左/中/右/两端）
│   │   ├── IndentMenu.ts         # 缩进/取消缩进
│   │   ├── LineHeightMenu.ts     # 行高下拉
│   │   ├── LinkMenu.ts           # 插入/编辑链接
│   │   ├── ImageMenu.ts          # 插入图片
│   │   ├── VideoMenu.ts          # 插入视频
│   │   ├── TableMenu.ts          # 表格操作
│   │   ├── BlockquoteMenu.ts     # 引用
│   │   ├── CodeBlockMenu.ts      # 代码块
│   │   ├── HorizontalRuleMenu.ts # 分割线
│   │   ├── UndoRedoMenu.ts       # 撤销/重做
│   │   ├── ClearStyleMenu.ts     # 清除格式
│   │   ├── EmojiMenu.ts          # 表情
│   │   ├── TaskListMenu.ts       # 任务列表
│   │   └── SubSupMenu.ts         # 上标/下标
│   └── panels/
│       ├── ColorPicker.ts        # 颜色选择面板（预设色 + 自定义色）
│       ├── LinkPanel.ts          # 链接编辑浮层
│       ├── ImagePanel.ts         # 图片插入浮层（URL / 上传）
│       ├── VideoPanel.ts         # 视频插入浮层（URL / 上传）
│       ├── TablePanel.ts         # 表格行列数选择器
│       ├── EmojiPanel.ts         # Unicode emoji 网格
│       └── DropdownPanel.ts      # 通用下拉面板基类
├── extensions/
│   ├── FontSize.ts               # 自定义字号扩展（基于 @tiptap/extension-text-style）
│   ├── LineHeight.ts             # 自定义行高扩展（基于 @tiptap/extension-text-style）
│   ├── Indent.ts                 # 自定义缩进扩展
│   └── Video.ts                  # 自定义视频节点扩展（iframe 视口）
├── theme/
│   ├── theme.css                 # Light 主题 CSS 变量（默认）
│   ├── theme-dark.css            # Dark 主题 CSS 变量
│   └── editor.css                # 编辑器内容区域基础样式（ProseMirror）
├── i18n/
│   ├── index.ts                  # i18n 管理器（动态切换、批量注册）
│   ├── zh-CN.ts                  # 中文（默认，key 即中文）
│   └── en-US.ts                  # 英文翻译映射
└── types/
    └── index.ts                  # 公共类型（EditorConfig、MenuItemConfig、Locale 等）
```

## 技术栈

| 分类 | 技术 | 版本 |
|------|------|------|
| 编辑器核心 | @tiptap/core | 3.x |
| 扩展集 | @tiptap/starter-kit | 3.x |
| 额外扩展 | @tiptap/extension-* | 3.x |
| 构建 | @rslib/core | 0.x |
| 语言 | TypeScript | 5.x |
| 包管理 | pnpm | 11.x |

## 依赖清单

### 运行时依赖

```
@tiptap/core
@tiptap/starter-kit
@tiptap/extension-text-style
@tiptap/extension-color
@tiptap/extension-highlight
@tiptap/extension-text-align
@tiptap/extension-font-family
@tiptap/extension-table
@tiptap/extension-table-row
@tiptap/extension-table-cell
@tiptap/extension-table-header
@tiptap/extension-image
@tiptap/extension-task-list
@tiptap/extension-task-item
@tiptap/extension-subscript
@tiptap/extension-superscript
@tiptap/extension-placeholder
```

### 开发依赖

```
@rslib/core
typescript
```

## 接口约定

### createEditor

核心工厂函数，参数与返回值：

```ts
interface EditorConfig {
  container: string | HTMLElement    // 挂载容器
  content?: string                   // 初始 HTML 内容
  placeholder?: string               // 占位文字
  theme?: 'light' | 'dark'          // 主题，默认 'light'
  locale?: 'zh-CN' | 'en-US'       // 语言，默认 'zh-CN'
  toolbar?: ToolbarConfig           // 工具栏配置
  uploadImage?: (file: File) => Promise<string>  // 图片上传回调
  uploadVideo?: (file: File) => Promise<string>  // 视频上传回调
  onChange?: (html: string, json: object) => void
  readonly?: boolean
}

interface EditorInstance {
  getHTML(): string
  getJSON(): object
  setHTML(html: string): void
  setJSON(json: object): void
  setLocale(locale: string): void
  setTheme(theme: string): void
  setReadonly(readonly: boolean): void
  destroy(): void
  getEditor(): Editor
}
```

### 菜单项架构

每个菜单项继承 `BaseMenuItem`：

```ts
abstract class BaseMenuItem {
  abstract name: string
  abstract icon: string          // SVG 字符串
  abstract title: string         // i18n key

  render(container: HTMLElement): void
  update(editor: Editor): void
  destroy(): void
}
```

### 扩展预设

`src/editor/extensions.ts` 统一导出所有扩展配置：

```ts
export const allExtensions = [
  StarterKit.configure({ ... }),
  TextStyle,
  Color,
  Highlight.configure({ multicolor: true }),
  TextAlign.configure({ types: ['heading', 'paragraph'] }),
  FontFamily,
  Table.configure({ resizable: true }),
  TableRow, TableCell, TableHeader,
  Image.configure({ allowBase64: true, inline: false }),
  TaskList, TaskItem.configure({ nested: true }),
  Subscript, Superscript,
  Placeholder,
  FontSize,    // 自定义
  LineHeight,  // 自定义
  Indent,      // 自定义
  Video,       // 自定义
]
```

## wangEditor 功能对照表

| wangEditor 菜单 | 对应实现 |
|-----------------|---------|
| bold, italic, underline, through, code | StarterKit (Bold/Italic/Underline/Strike/Code) |
| header1-3 | StarterKit (Heading levels 1-3) |
| blockquote | StarterKit (Blockquote) |
| bulletedList, numberedList | StarterKit (BulletList/OrderedList) |
| codeBlock, codeSelectLang | StarterKit (CodeBlock)，不含语法高亮 |
| divider | StarterKit (HorizontalRule) |
| undo, redo | StarterKit (UndoRedo) |
| color | @tiptap/extension-color |
| bgColor | @tiptap/extension-highlight |
| fontSize | 自定义 FontSize 扩展 |
| fontFamily | @tiptap/extension-font-family |
| justifyLeft/Right/Center | @tiptap/extension-text-align |
| lineHeight | 自定义 LineHeight 扩展 |
| indent, delIndent | 自定义 Indent 扩展 |
| insertLink, editLink, unLink | StarterKit (Link) + LinkPanel |
| insertImage, uploadImage | @tiptap/extension-image + ImagePanel |
| insertTable + 行列操作 | @tiptap/extension-table 系列 + TablePanel |
| insertVideo, deleteVideo | 自定义 Video 扩展 + VideoPanel |
| emotion | EmojiPanel（Unicode emoji） |
| clearStyle | editor.chain().unsetAllMarks().clearNodes() |
| taskList | @tiptap/extension-task-list |

## 语言规范

- 代码注释、文档、UI 显示文字、git commit 均使用**简体中文**
- 文件级注释必须存在，位于文件第一行，概述文件职责
- i18n key 直接使用中文，如 `{ "加粗": "加粗" }`，英文 `{ "加粗": "Bold" }`

## 编码原则

- 代码是唯一判断依据
- 不添加不必要的抽象层
- 代码体积控制：
  - 预警阈值：文件/类 300 行，函数/方法 40 行
  - 强制拆分阈值：文件/类 400 行，函数/方法 60 行

## 主题

- CSS 变量驱动，通过容器 `data-theme` 属性切换
- `theme.css` 定义变量（light），`theme-dark.css` 覆写 dark 值

## 构建

- rslib 输出 ESM + CJS 双格式
- bundle 模式，CSS 内联到 JS
- 生成 `.d.ts` 类型声明
- 所有 `@tiptap/*` 设为 external

## 命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发 watch 模式 |
| `pnpm build` | 生产构建 |
| `pnpm check` | TypeScript 类型检查 |

## 开发边界

- 任务完成后必须执行 `pnpm check`，确保 TypeScript 类型检查通过
- 不提交临时文件、`node_modules`、`.env`
- 临时文件统一放入仓库根目录 `.tmp/`
