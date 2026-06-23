// 斜体菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class ItalicMenu extends BaseMenuItem {
  name = 'italic'
  group = 'format'
  title = '斜体'
  icon = icons.italic

  update(editor: Editor): void {
    this.setActive(editor.isActive('italic'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleItalic().run()
  }
}
