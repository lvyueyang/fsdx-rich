// 行高下拉菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { icons } from '../icons'

const LINE_HEIGHTS = ['1', '1.15', '1.5', '1.75', '2', '2.5', '3']

export class LineHeightMenu extends BaseMenuItem {
  name = 'lineHeight'
  group = 'paragraph'
  title = '行高'
  icon = icons.lineHeight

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
      minWidth: '60px',
      zIndex: '1000',
    })

    const rect = this.button.getBoundingClientRect()
    this.dropdown.style.left = `${rect.left}px`
    this.dropdown.style.top = `${rect.bottom + 4}px`

    LINE_HEIGHTS.forEach((lh) => {
      const item = document.createElement('div')
      item.textContent = lh
      Object.assign(item.style, {
        padding: '4px 12px',
        cursor: 'pointer',
        fontSize: '13px',
        color: 'var(--fsdx-text)',
        borderRadius: '4px',
        height: '26px',
        display: 'flex',
        alignItems: 'center',
      })
      item.addEventListener('mouseenter', () => {
        item.style.background = 'var(--fsdx-dropdown-hover-bg)'
      })
      item.addEventListener('mouseleave', () => {
        item.style.background = ''
      })
      item.addEventListener('click', () => {
        this.editor?.chain().focus().setLineHeight(lh).run()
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
