// 删除线菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class StrikeMenu extends BaseMenuItem {
  name = 'strike'
  group = 'format'
  title = '删除线'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.3 4.9c-2.3-.6-4.4-1-6.2-.9-2.7 0-5.3.7-5.3 3.6 0 1.5 1.8 3.3 3.6 3.9h.2m8.2 3.7c.3 1.3.3 2.2 0 3.1-1.3 2.4-4.4 3.2-7.2 2.5-2.5-.6-4.3-2.1-5.3-3.9"/><line x1="4" y1="12" x2="20" y2="12"/></svg>'

  update(editor: Editor): void {
    this.setActive(editor.isActive('strike'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleStrike().run()
  }
}
