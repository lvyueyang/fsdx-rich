// 加粗菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class BoldMenu extends BaseMenuItem {
  name = 'bold'
  group = 'format'
  title = '加粗'
  icon = icons.bold

  update(editor: Editor): void {
    this.setActive(editor.isActive('bold'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleBold().run()
  }
}
