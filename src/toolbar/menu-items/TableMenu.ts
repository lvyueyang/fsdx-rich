// 表格菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { TablePanel } from '../panels/TablePanel'

export class TableMenu extends BaseMenuItem {
  name = 'table'
  group = 'insert'
  title = '插入表格'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>'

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
