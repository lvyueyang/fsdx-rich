// 清除格式菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class ClearStyleMenu extends BaseMenuItem {
  name = 'clearStyle'
  group = 'format'
  title = '清除格式'
  icon = icons.clearStyle

  update(_editor: Editor): void {}

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().unsetAllMarks().clearNodes().run()
  }
}
