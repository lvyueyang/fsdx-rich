// 引用菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class BlockquoteMenu extends BaseMenuItem {
  name = 'blockquote'
  group = 'insert'
  title = '引用'
  icon = icons.blockquote

  update(editor: Editor): void {
    this.setActive(editor.isActive('blockquote'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleBlockquote().run()
  }
}
