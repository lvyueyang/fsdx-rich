// 下划线菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class UnderlineMenu extends BaseMenuItem {
  name = 'underline'
  group = 'format'
  title = '下划线'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/></svg>'

  update(editor: Editor): void {
    this.setActive(editor.isActive('underline'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleUnderline().run()
  }
}
