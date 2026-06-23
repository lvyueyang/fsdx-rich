// 清除格式菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class ClearStyleMenu extends BaseMenuItem {
  name = 'clearStyle'
  group = 'format'
  title = '清除格式'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4v16"/><path d="M4 4h12"/><path d="M10 12h8"/></svg>'

  update(_editor: Editor): void {}

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().unsetAllMarks().clearNodes().run()
  }
}
