// 表情菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { EmojiPanel } from '../panels/EmojiPanel'
import { icons } from '../icons'

export class EmojiMenu extends BaseMenuItem {
  name = 'emoji'
  group = 'insert'
  title = '表情'
  icon = icons.emoji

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
