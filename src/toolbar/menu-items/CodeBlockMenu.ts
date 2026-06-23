// 代码块菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class CodeBlockMenu extends BaseMenuItem {
  name = 'codeBlock'
  group = 'insert'
  title = '代码块'
  icon = icons.code

  update(editor: Editor): void {
    this.setActive(editor.isActive('codeBlock'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleCodeBlock().run()
  }
}
