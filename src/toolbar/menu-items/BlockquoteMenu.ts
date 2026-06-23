// 引用菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class BlockquoteMenu extends BaseMenuItem {
  name = 'blockquote'
  group = 'insert'
  title = '引用'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 6H3"/><path d="M21 12H8"/><path d="M21 18H8"/><path d="M3 12v6"/></svg>'

  update(editor: Editor): void {
    this.setActive(editor.isActive('blockquote'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleBlockquote().run()
  }
}
