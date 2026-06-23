// 上标/下标菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class SubSupMenu extends BaseMenuItem {
  name = 'subSup'
  group = 'format'
  title = '上标'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l10-16"/><path d="M14 20L4 4"/></svg>'

  update(editor: Editor): void {
    this.setActive(editor.isActive('superscript') || editor.isActive('subscript'))
  }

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

    const createBtn = (label: string, action: () => void, isActive: boolean) => {
      const btn = document.createElement('div')
      btn.textContent = label
      Object.assign(btn.style, {
        padding: '4px 10px',
        cursor: 'pointer',
        fontSize: '12px',
        color: isActive ? 'var(--fsdx-menu-active-text)' : 'var(--fsdx-text)',
        background: isActive ? 'var(--fsdx-menu-active-bg)' : 'transparent',
        borderRadius: '4px',
        whiteSpace: 'nowrap',
      })
      btn.addEventListener('mouseenter', () => {
        if (!isActive) btn.style.background = 'var(--fsdx-dropdown-hover-bg)'
      })
      btn.addEventListener('mouseleave', () => {
        if (!isActive) btn.style.background = 'transparent'
      })
      btn.addEventListener('click', () => {
        action()
        if (dropdown.parentNode) document.body.removeChild(dropdown)
      })
      return btn
    }

    const isSup = this.editor?.isActive('superscript')
    const isSub = this.editor?.isActive('subscript')

    dropdown.appendChild(createBtn('上标', () => {
      this.editor?.chain().focus().toggleSuperscript().run()
    }, !!isSup))
    dropdown.appendChild(createBtn('下标', () => {
      this.editor?.chain().focus().toggleSubscript().run()
    }, !!isSub))

    document.body.appendChild(dropdown)

    const closeHandler = (ev: MouseEvent) => {
      if (!dropdown.contains(ev.target as Node) && ev.target !== this.button) {
        if (dropdown.parentNode) document.body.removeChild(dropdown)
        document.removeEventListener('click', closeHandler)
      }
    }
    setTimeout(() => document.addEventListener('click', closeHandler), 0)
  }
}
