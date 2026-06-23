// 颜色选择面板，提供预设颜色和自定义颜色输入
import { DropdownPanel } from './DropdownPanel'

/** 预设颜色列表 */
const PRESET_COLORS = [
  '#000000', '#1f2329', '#646a73', '#8f959e', '#c9cdd4',
  '#3370ff', '#2860e1', '#1f4cc4',
  '#ff4d4f', '#ff6b6d', '#cf1322',
  '#ff8f1f', '#ffa754', '#d46b08',
  '#00b578', '#26d98b', '#08916a',
  '#f6f8fa', '#f2f3f5', '#e5e6eb', '#dee0e3',
  '#fef0f0', '#fde2e2',
  '#fff3e0', '#ffe7ba',
  '#edf4ff', '#d6e4ff',
  '#e6faf4', '#cdf3e4',
  '#ffffff',
  'transparent',
]

export class ColorPicker extends DropdownPanel {
  /** 当前选中颜色 */
  private currentColor = '#000000'
  /** 颜色选择回调 */
  private onSelect: ((color: string) => void) | null = null
  /** 是否显示透明/清除按钮 */
  private showClear: boolean

  constructor(showClear = false) {
    super()
    this.showClear = showClear
    this.render()
  }

  /** 设置初始颜色 */
  setColor(color: string): void {
    this.currentColor = color
    this.render()
  }

  /** 设置颜色选择回调 */
  setOnSelect(callback: (color: string) => void): void {
    this.onSelect = callback
  }

  /** 渲染颜色面板 */
  private render(): void {
    this.panel.className = 'fsdx-color-picker'
    this.panel.style.cssText = `
      display: none;
      background: var(--fsdx-panel-bg);
      border: 1px solid var(--fsdx-panel-border);
      border-radius: var(--fsdx-panel-radius);
      padding: var(--fsdx-panel-padding);
      box-shadow: var(--fsdx-panel-shadow);
      min-width: 200px;
    `

    this.panel.innerHTML = ''

    const grid = document.createElement('div')
    grid.style.cssText = `
      display: grid;
      grid-template-columns: repeat(8, 24px);
      gap: 4px;
      margin-bottom: 8px;
    `

    PRESET_COLORS.forEach((color) => {
      const cell = document.createElement('div')
      const isTransparent = color === 'transparent'
      cell.style.cssText = `
        width: 24px;
        height: 24px;
        border-radius: 4px;
        cursor: pointer;
        border: 1px solid var(--fsdx-border);
        box-sizing: border-box;
        ${isTransparent
          ? 'background: repeating-conic-gradient(#e5e6eb 0% 25%, transparent 0% 50%) 50% / 8px 8px;'
          : `background-color: ${color};`
        }
        ${color === this.currentColor
          ? 'box-shadow: 0 0 0 2px var(--fsdx-primary); border-color: var(--fsdx-primary);'
          : ''
        }
      `
      cell.addEventListener('click', () => {
        const selectedColor = isTransparent ? '' : color
        this.onSelect?.(selectedColor)
        this.hide()
      })
      grid.appendChild(cell)
    })

    this.panel.appendChild(grid)

    // 自定义颜色输入
    const customRow = document.createElement('div')
    customRow.style.cssText = 'display: flex; gap: 6px; align-items: center;'

    const customInput = document.createElement('input')
    customInput.type = 'text'
    customInput.placeholder = '#000000'
    customInput.value = this.currentColor || ''
    customInput.style.cssText = `
      flex: 1;
      padding: 4px 8px;
      border: 1px solid var(--fsdx-input-border);
      border-radius: var(--fsdx-input-radius);
      font-size: 12px;
      background: var(--fsdx-input-bg);
      color: var(--fsdx-text);
      outline: none;
    `

    const applyBtn = document.createElement('button')
    applyBtn.textContent = '确认'
    applyBtn.style.cssText = `
      padding: 4px 8px;
      border: none;
      border-radius: var(--fsdx-btn-radius);
      background: var(--fsdx-btn-primary-bg);
      color: var(--fsdx-btn-primary-text);
      cursor: pointer;
      font-size: 12px;
    `
    applyBtn.addEventListener('click', () => {
      const val = customInput.value.trim()
      if (val) {
        this.onSelect?.(val)
        this.hide()
      }
    })

    customRow.appendChild(customInput)
    customRow.appendChild(applyBtn)
    this.panel.appendChild(customRow)
  }
}
