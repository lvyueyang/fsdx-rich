// 分割线菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class HorizontalRuleMenu extends BaseMenuItem {
  name = 'horizontalRule'
  group = 'insert'
  title = '分割线'
  icon = icons.horizontalRule

  update(_editor: Editor): void {}

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().setHorizontalRule().run()
  }
}
