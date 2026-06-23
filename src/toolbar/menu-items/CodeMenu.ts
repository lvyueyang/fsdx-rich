// 行内代码菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class CodeMenu extends BaseMenuItem {
  name = 'code'
  group = 'format'
  title = '行内代码'
  icon = icons.code

  update(editor: Editor): void {
    this.setActive(editor.isActive('code'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleCode().run()
  }
}
