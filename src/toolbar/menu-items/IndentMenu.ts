// 缩进/取消缩进菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class IndentMenu extends BaseMenuItem {
  name = 'indent'
  group = 'paragraph'
  title = '增加缩进'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 8 7 12 3 16"/><line x1="21" y1="12" x2="11" y2="12"/><line x1="21" y1="6" x2="11" y2="6"/><line x1="21" y1="18" x2="11" y2="18"/></svg>'

  update(_editor: Editor): void {}

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button) return

    const dropdown = document.createElement('div')
    Object.assign(dropdown.style, {
      position: 'fixed',
      background: 'var(--fsdx-dropdown-bg)',
      border: '1px solid var(--fsdx-panel-border)',
      borderRadius: 'var(--fsdx-dropdown-radius)',
      boxShadow: 'var(--fsdx-panel-shadow)',
      padding: '4px',
      display: 'flex',
      gap: '2px',
      zIndex: '1000',
    })

    const rect = this.button.getBoundingClientRect()
    dropdown.style.left = `${rect.left}px`
    dropdown.style.top = `${rect.bottom + 4}px`

    const createBtn = (label: string, action: () => void) => {
      const btn = document.createElement('div')
      btn.textContent = label
      Object.assign(btn.style, {
        padding: '4px 10px',
        cursor: 'pointer',
        fontSize: '12px',
        color: 'var(--fsdx-text)',
        borderRadius: '4px',
        whiteSpace: 'nowrap',
      })
      btn.addEventListener('mouseenter', () => {
        btn.style.background = 'var(--fsdx-dropdown-hover-bg)'
      })
      btn.addEventListener('mouseleave', () => {
        btn.style.background = ''
      })
      btn.addEventListener('click', () => {
        action()
        if (dropdown.parentNode) {
          document.body.removeChild(dropdown)
        }
      })
      return btn
    }

    dropdown.appendChild(createBtn('增加缩进', () => {
      this.editor?.chain().focus().indent().run()
    }))
    dropdown.appendChild(createBtn('减少缩进', () => {
      this.editor?.chain().focus().outdent().run()
    }))

    document.body.appendChild(dropdown)

    const closeHandler = (ev: MouseEvent) => {
      if (!dropdown.contains(ev.target as Node) && ev.target !== this.button) {
        if (dropdown.parentNode) {
          document.body.removeChild(dropdown)
        }
        document.removeEventListener('click', closeHandler)
      }
    }
    setTimeout(() => document.addEventListener('click', closeHandler), 0)
  }
}
