// 背景色菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { ColorPicker } from '../panels/ColorPicker'
import { icons } from '../icons'

export class HighlightMenu extends BaseMenuItem {
  name = 'highlight'
  group = 'color'
  title = '背景色'
  icon = icons.highlight

  private picker: ColorPicker | null = null

  update(_editor: Editor): void {}

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button) return

    if (!this.picker) {
      this.picker = new ColorPicker(true)
      this.picker.setOnSelect((color) => {
        if (color) {
          this.editor?.chain().focus().setHighlight({ color }).run()
        } else {
          this.editor?.chain().focus().unsetHighlight().run()
        }
      })
    }

    this.picker.toggle(this.button)
  }

  destroy(): void {
    this.picker?.destroy()
    super.destroy()
  }
}
