// 撤销/重做菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

export class UndoRedoMenu extends BaseMenuItem {
  name = 'undoRedo'
  group = 'history'
  title = '撤销'
  icon = ''

  private undoBtn: HTMLButtonElement | null = null
  private redoBtn: HTMLButtonElement | null = null

  update(editor: Editor): void {
    if (this.undoBtn) {
      this.undoBtn.disabled = !editor.can().undo()
      this.undoBtn.style.opacity = editor.can().undo() ? '1' : '0.4'
    }
    if (this.redoBtn) {
      this.redoBtn.disabled = !editor.can().redo()
      this.redoBtn.style.opacity = editor.can().redo() ? '1' : '0.4'
    }
  }

  /** 覆写 render，渲染两个按钮 */
  render(container: HTMLElement): void {
    this.undoBtn = this.createButton(
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
      '撤销',
      () => this.editor?.chain().focus().undo().run()
    )
    this.redoBtn = this.createButton(
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
      '重做',
      () => this.editor?.chain().focus().redo().run()
    )
    container.appendChild(this.undoBtn)
    container.appendChild(this.redoBtn)
  }

  private createButton(icon: string, title: string, onClick: () => void): HTMLButtonElement {
    const btn = document.createElement('button')
    btn.className = 'fsdx-toolbar-item'
    btn.title = title
    btn.innerHTML = icon
    Object.assign(btn.style, {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 'var(--fsdx-toolbar-item-size)',
      height: 'var(--fsdx-toolbar-item-size)',
      border: 'none',
      borderRadius: 'var(--fsdx-toolbar-item-radius)',
      background: 'transparent',
      color: 'var(--fsdx-text)',
      cursor: 'pointer',
      padding: '0',
      flexShrink: '0',
      transition: 'background 0.15s',
    })
    btn.addEventListener('mouseenter', () => {
      btn.style.background = 'var(--fsdx-toolbar-item-hover-bg)'
    })
    btn.addEventListener('mouseleave', () => {
      btn.style.background = 'transparent'
    })
    btn.addEventListener('click', onClick)
    return btn
  }

  protected handleClick(_e: MouseEvent): void {
    // 使用 render 中的独立按钮处理点击
  }

  destroy(): void {
    [this.undoBtn, this.redoBtn].forEach((btn) => {
      if (btn?.parentNode) btn.parentNode.removeChild(btn)
    })
  }
}
