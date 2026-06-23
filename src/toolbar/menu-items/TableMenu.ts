// 表格菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { TablePanel } from '../panels/TablePanel'
import { icons } from '../icons'

export class TableMenu extends BaseMenuItem {
  name = 'table'
  group = 'insert'
  title = '插入表格'
  icon = icons.table

  private tablePanel: TablePanel | null = null

  update(editor: Editor): void {
    this.setActive(editor.isActive('table'))
  }

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button) return

    // 如果当前在表格中，显示表格操作菜单
    if (this.editor?.isActive('table')) {
      this.showTableActions()
      return
    }

    // 否则显示行列选择器
    if (!this.tablePanel) {
      this.tablePanel = new TablePanel()
      this.tablePanel.setOnInsert((rows, cols) => {
        this.editor?.chain().focus().insertTable({ rows, cols, withHeaderRow: true }).run()
      })
    }

    this.tablePanel.toggle(this.button)
  }

  private showTableActions(): void {
    const dropdown = document.createElement('div')
    Object.assign(dropdown.style, {
      position: 'fixed',
      background: 'var(--fsdx-dropdown-bg)',
      border: '1px solid var(--fsdx-panel-border)',
      borderRadius: 'var(--fsdx-dropdown-radius)',
      boxShadow: 'var(--fsdx-panel-shadow)',
      padding: '4px',
      minWidth: '140px',
      zIndex: '1000',
    })

    const rect = this.button!.getBoundingClientRect()
    dropdown.style.left = `${rect.left}px`
    dropdown.style.top = `${rect.bottom + 4}px`

    const actions: { label: string; action: () => void }[] = [
      { label: '上方插入行', action: () => this.editor?.chain().focus().addRowBefore().run() },
      { label: '下方插入行', action: () => this.editor?.chain().focus().addRowAfter().run() },
      { label: '删除当前行', action: () => this.editor?.chain().focus().deleteRow().run() },
      { label: '左侧插入列', action: () => this.editor?.chain().focus().addColumnBefore().run() },
      { label: '右侧插入列', action: () => this.editor?.chain().focus().addColumnAfter().run() },
      { label: '删除当前列', action: () => this.editor?.chain().focus().deleteColumn().run() },
      { label: '切换表头', action: () => this.editor?.chain().focus().toggleHeaderRow().run() },
      { label: '删除表格', action: () => this.editor?.chain().focus().deleteTable().run() },
    ]

    actions.forEach(({ label, action }) => {
      const item = document.createElement('div')
      item.textContent = label
      Object.assign(item.style, {
        padding: '6px 12px',
        cursor: 'pointer',
        fontSize: '13px',
        color: 'var(--fsdx-text)',
        borderRadius: '4px',
      })
      item.addEventListener('mouseenter', () => {
        item.style.background = 'var(--fsdx-dropdown-hover-bg)'
      })
      item.addEventListener('mouseleave', () => {
        item.style.background = ''
      })
      item.addEventListener('click', () => {
        action()
        document.body.removeChild(dropdown)
      })
      dropdown.appendChild(item)
    })

    document.body.appendChild(dropdown)

    const closeHandler = (ev: MouseEvent) => {
      if (!dropdown.contains(ev.target as Node) && ev.target !== this.button) {
        if (dropdown.parentNode) document.body.removeChild(dropdown)
        document.removeEventListener('click', closeHandler)
      }
    }
    setTimeout(() => document.addEventListener('click', closeHandler), 0)
  }

  destroy(): void {
    this.tablePanel?.destroy()
    super.destroy()
  }
}
