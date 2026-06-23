// 删除线菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class StrikeMenu extends BaseMenuItem {
  name = 'strike'
  group = 'format'
  title = '删除线'
  icon = icons.strike

  update(editor: Editor): void {
    this.setActive(editor.isActive('strike'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleStrike().run()
  }
}
