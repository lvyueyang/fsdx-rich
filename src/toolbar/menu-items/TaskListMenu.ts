// 任务列表菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

export class TaskListMenu extends BaseMenuItem {
  name = 'taskList'
  group = 'list'
  title = '任务列表'
  icon = icons.taskList

  update(editor: Editor): void {
    this.setActive(editor.isActive('taskList'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleTaskList().run()
  }
}
