// 下划线菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class UnderlineMenu extends BaseMenuItem {
  name = 'underline'
  group = 'format'
  title = '下划线'
  icon = icons.underline

  update(editor: Editor): void {
    this.setActive(editor.isActive('underline'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleUnderline().run()
  }
}
