// fsdx-rich 入口文件，导出编辑器工厂函数和公共类型
export { createEditor } from './createEditor'
export type {
  EditorConfig,
  EditorInstance,
  ToolbarConfig,
  BubbleMenuConfig,
  MenuItemConfig,
  Locale,
} from './types'
export {
  setLocale,
  getLocale,
  registerLocale,
} from './i18n'
export type { TFunction } from './i18n'
export { EditorCore } from './editor/EditorCore'
export { getExtensions } from './editor/extensions'
