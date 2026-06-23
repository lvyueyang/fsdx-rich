// 公共类型定义
import type { Editor } from '@tiptap/core'

/** 编辑器配置 */
export interface EditorConfig {
  /** 挂载容器，CSS 选择器或 DOM 元素 */
  container: string | HTMLElement
  /** 初始 HTML 内容 */
  content?: string
  /** 占位文字 */
  placeholder?: string
  /** 主题，默认 'light' */
  theme?: 'light' | 'dark'
  /** 语言，默认 'zh-CN' */
  locale?: 'zh-CN' | 'en-US'
  /** 工具栏配置 */
  toolbar?: ToolbarConfig
  /** 图片上传回调，返回图片 URL */
  uploadImage?: (file: File) => Promise<string>
  /** 视频上传回调，返回视频 URL */
  uploadVideo?: (file: File) => Promise<string>
  /** 内容变更回调 */
  onChange?: (html: string, json: object) => void
  /** 只读模式 */
  readonly?: boolean
  /** 气泡菜单，默认开启，传 false 关闭 */
  bubbleMenu?: boolean | BubbleMenuConfig
}

/** 工具栏配置 */
export interface ToolbarConfig {
  /** 要显示的菜单项名称列表，不传则显示全部 */
  items?: string[]
  /** 要排除的菜单项名称列表 */
  exclude?: string[]
}

/** 气泡菜单配置 */
export interface BubbleMenuConfig {
  /** 要显示的气泡菜单项名称列表，不传则显示默认项 */
  items?: string[]
}

/** 编辑器实例对外接口 */
export interface EditorInstance {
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

/** 菜单项配置 */
export interface MenuItemConfig {
  /** 菜单唯一标识 */
  name: string
  /** SVG 图标字符串 */
  icon: string
  /** 提示文字 i18n key */
  title: string
  /** 所属分组 */
  group?: string
}

/** 语言包 */
export type Locale = Record<string, string>

/** 面板位置 */
export type PanelPosition = 'bottom' | 'right'
