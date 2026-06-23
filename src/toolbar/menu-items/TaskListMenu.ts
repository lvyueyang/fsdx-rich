// 任务列表菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class TaskListMenu extends BaseMenuItem {
  name = 'taskList'
  group = 'list'
  title = '任务列表'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'

  update(editor: Editor): void {
    this.setActive(editor.isActive('taskList'))
  }

  protected handleClick(_e: MouseEvent): void {
    this.editor?.chain().focus().toggleTaskList().run()
  }
}
