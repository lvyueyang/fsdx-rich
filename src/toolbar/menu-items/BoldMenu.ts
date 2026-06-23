// 加粗菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class BoldMenu extends BaseMenuItem {
  name = 'bold'
  group = 'format'
  title = '加粗'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>'

  update(editor: Editor): void {
    this.setActive(editor.isActive('bold'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleBold().run()
  }
}
