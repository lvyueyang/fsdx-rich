// 表情菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { EmojiPanel } from '../panels/EmojiPanel'

export class EmojiMenu extends BaseMenuItem {
  name = 'emoji'
  group = 'insert'
  title = '表情'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>'

  private panel: EmojiPanel | null = null

  update(_editor: Editor): void {}

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button) return

    if (!this.panel) {
      this.panel = new EmojiPanel()
      this.panel.setOnSelect((emoji) => {
        this.editor?.chain().focus().insertContent(emoji).run()
      })
    }

    this.panel.toggle(this.button)
  }

  destroy(): void {
    this.panel?.destroy()
    super.destroy()
  }
}
