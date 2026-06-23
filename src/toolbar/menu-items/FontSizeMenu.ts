// 字号下拉菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

const FONT_SIZES = [
  '12px', '13px', '14px', '15px', '16px', '18px',
  '20px', '24px', '28px', '32px', '36px', '48px',
]

export class FontSizeMenu extends BaseMenuItem {
  name = 'fontSize'
  group = 'font'
  title = '字号'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>'

  private dropdown: HTMLElement | null = null
  private dropdownVisible = false

  update(_editor: Editor): void {}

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
      minWidth: '80px',
      maxHeight: '300px',
      overflowY: 'auto',
      zIndex: '1000',
    })

    const rect = this.button.getBoundingClientRect()
    this.dropdown.style.left = `${rect.left}px`
    this.dropdown.style.top = `${rect.bottom + 4}px`

    FONT_SIZES.forEach((size) => {
      const item = document.createElement('div')
      item.textContent = size
      Object.assign(item.style, {
        padding: '4px 12px',
        cursor: 'pointer',
        fontSize: '13px',
        color: 'var(--fsdx-text)',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        height: '28px',
      })
      item.addEventListener('mouseenter', () => {
        item.style.background = 'var(--fsdx-dropdown-hover-bg)'
      })
      item.addEventListener('mouseleave', () => {
        item.style.background = ''
      })
      item.addEventListener('click', () => {
        this.editor?.chain().focus().setFontSize(size).run()
        this.hideDropdown()
      })
      this.dropdown!.appendChild(item)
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
