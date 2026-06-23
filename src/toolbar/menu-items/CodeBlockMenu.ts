// 代码块菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class CodeBlockMenu extends BaseMenuItem {
  name = 'codeBlock'
  group = 'insert'
  title = '代码块'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'

  update(editor: Editor): void {
    this.setActive(editor.isActive('codeBlock'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleCodeBlock().run()
  }
}
