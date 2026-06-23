// 斜体菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class ItalicMenu extends BaseMenuItem {
  name = 'italic'
  group = 'format'
  title = '斜体'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/></svg>'

  update(editor: Editor): void {
    this.setActive(editor.isActive('italic'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleItalic().run()
  }
}
