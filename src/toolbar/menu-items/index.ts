// 菜单项注册表，统一管理所有菜单项的排序和分组
import type { BaseMenuItem } from './BaseMenuItem'
import { BoldMenu } from './BoldMenu'
import { ItalicMenu } from './ItalicMenu'
import { UnderlineMenu } from './UnderlineMenu'
import { StrikeMenu } from './StrikeMenu'
import { CodeMenu } from './CodeMenu'
import { HeadingMenu } from './HeadingMenu'
import { FontSizeMenu } from './FontSizeMenu'
import { FontFamilyMenu } from './FontFamilyMenu'
import { ColorMenu } from './ColorMenu'
import { HighlightMenu } from './HighlightMenu'
import { TextAlignMenu } from './TextAlignMenu'
import { IndentMenu } from './IndentMenu'
import { LineHeightMenu } from './LineHeightMenu'
import { LinkMenu } from './LinkMenu'
import { ImageMenu } from './ImageMenu'
import { VideoMenu } from './VideoMenu'
import { TableMenu } from './TableMenu'
import { BlockquoteMenu } from './BlockquoteMenu'
import { CodeBlockMenu } from './CodeBlockMenu'
import { HorizontalRuleMenu } from './HorizontalRuleMenu'
import { UndoRedoMenu } from './UndoRedoMenu'
import { ClearStyleMenu } from './ClearStyleMenu'
import { EmojiMenu } from './EmojiMenu'
import { TaskListMenu } from './TaskListMenu'
import { SubSupMenu } from './SubSupMenu'

/** 默认菜单项按顺序排列 */
export const defaultMenuItems: (() => BaseMenuItem)[] = [
  // 第一行：文本格式
  () => new BoldMenu(),
  () => new ItalicMenu(),
  () => new UnderlineMenu(),
  () => new StrikeMenu(),
  () => new CodeMenu(),
  () => new SubSupMenu(),
  () => new ClearStyleMenu(),

  // 分隔
  () => new HeadingMenu(),
  () => new FontFamilyMenu(),
  () => new FontSizeMenu(),

  // 分隔
  () => new ColorMenu(),
  () => new HighlightMenu(),

  // 分隔
  () => new TextAlignMenu(),
  () => new IndentMenu(),
  () => new LineHeightMenu(),

  // 分隔
  () => new LinkMenu(),
  () => new ImageMenu(),
  () => new VideoMenu(),
  () => new TableMenu(),

  // 分隔
  () => new BlockquoteMenu(),
  () => new CodeBlockMenu(),
  () => new HorizontalRuleMenu(),
  () => new TaskListMenu(),
  () => new EmojiMenu(),

  // 分隔
  () => new UndoRedoMenu(),
]

/** 按名称查找菜单项工厂 */
export function getMenuItemFactory(name: string): (() => BaseMenuItem) | undefined {
  return defaultMenuItems.find((f) => f().name === name)
}

/** 所有菜单项名称列表 */
export const allMenuItemNames = defaultMenuItems.map((f) => f().name)

export { ImageMenu, VideoMenu }
