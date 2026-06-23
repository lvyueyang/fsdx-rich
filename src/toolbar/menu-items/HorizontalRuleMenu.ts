// 分割线菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class HorizontalRuleMenu extends BaseMenuItem {
  name = 'horizontalRule'
  group = 'insert'
  title = '分割线'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="20" y2="12"/></svg>'

  update(_editor: Editor): void {}

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().setHorizontalRule().run()
  }
}
