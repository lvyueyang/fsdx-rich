// 文字对齐菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

const ALIGN_ITEMS: { align: string; icon: string; title: string }[] = [
  {
    align: 'left',
    title: '左对齐',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg>',
  },
  {
    align: 'center',
    title: '居中对齐',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="18" y1="14" x2="6" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg>',
  },
  {
    align: 'right',
    title: '右对齐',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="7" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="7" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg>',
  },
  {
    align: 'justify',
    title: '两端对齐',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg>',
  },
]

export class TextAlignMenu extends BaseMenuItem {
  name = 'textAlign'
  group = 'paragraph'
  title = '左对齐'
  icon = ALIGN_ITEMS[0].icon

  private dropdown: HTMLElement | null = null
  private dropdownVisible = false
  private currentAlign = 'left'

  update(editor: Editor): void {
    const active = ALIGN_ITEMS.find((a) => editor.isActive({ textAlign: a.align }))
    this.currentAlign = active?.align || 'left'
    this.icon = active?.icon || ALIGN_ITEMS[0].icon
    this.setActive(!!active)
    if (this.button) {
      this.button.innerHTML = this.icon
    }
  }

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (this.dropdownVisible) {
      this.hideDropdown()
    } else {
      this.showDropdown()
    }
  }

  private showDropdown(): void {
    if (!this.button) return
    this.hideDropdown()

    this.dropdown = document.createElement('div')
    Object.assign(this.dropdown.style, {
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
    this.dropdown.style.left = `${rect.left}px`
    this.dropdown.style.top = `${rect.bottom + 4}px`

    ALIGN_ITEMS.forEach((item) => {
      const btn = document.createElement('div')
      btn.innerHTML = item.icon
      btn.title = item.title
      const isActive = item.align === this.currentAlign
      Object.assign(btn.style, {
        width: '28px',
        height: '28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        borderRadius: '4px',
        color: isActive ? 'var(--fsdx-menu-active-text)' : 'var(--fsdx-text)',
        background: isActive ? 'var(--fsdx-menu-active-bg)' : 'transparent',
      })
      btn.addEventListener('mouseenter', () => {
        if (!isActive) btn.style.background = 'var(--fsdx-dropdown-hover-bg)'
      })
      btn.addEventListener('mouseleave', () => {
        if (!isActive) btn.style.background = 'transparent'
      })
      btn.addEventListener('click', () => {
        this.editor?.chain().focus().setTextAlign(item.align).run()
        this.hideDropdown()
      })
      this.dropdown!.appendChild(btn)
    })

    document.body.appendChild(this.dropdown)
    this.dropdownVisible = true
    setTimeout(() => document.addEventListener('click', this.handleDocClick), 0)
  }

  private hideDropdown(): void {
    if (this.dropdown) {
      document.body.removeChild(this.dropdown)
      this.dropdown = null
    }
    this.dropdownVisible = false
    document.removeEventListener('click', this.handleDocClick)
  }

  private handleDocClick = (e: MouseEvent): void => {
    if (this.dropdown && !this.dropdown.contains(e.target as Node) && e.target !== this.button) {
      this.hideDropdown()
    }
  }

  destroy(): void {
    this.hideDropdown()
    super.destroy()
  }
}
