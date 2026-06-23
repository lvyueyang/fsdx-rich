// 表格行列数选择器面板
import { DropdownPanel } from './DropdownPanel'
import { t } from '../../i18n'

export class TablePanel extends DropdownPanel {
  /** 插入表格回调 */
  private onInsert: ((rows: number, cols: number) => void) | null = null

  constructor() {
    super()
    this.render()
  }

  setOnInsert(callback: (rows: number, cols: number) => void): void {
    this.onInsert = callback
  }

  private render(): void {
    this.panel.className = 'fsdx-table-panel'
    this.panel.style.cssText = `
      display: none;
      background: var(--fsdx-panel-bg);
      border: 1px solid var(--fsdx-panel-border);
      border-radius: var(--fsdx-panel-radius);
      padding: 8px;
      box-shadow: var(--fsdx-panel-shadow);
    `

    this.panel.innerHTML = ''

    const label = document.createElement('div')
    label.textContent = t('插入表格')
    label.style.cssText = 'font-size: 12px; color: var(--fsdx-text-secondary); margin-bottom: 6px; text-align: center;'

    this.panel.appendChild(label)

    const maxRows = 10
    const maxCols = 10
    const cellSize = 20

    const grid = document.createElement('div')
    grid.style.cssText = `
      display: grid;
      grid-template-columns: repeat(${maxCols}, ${cellSize}px);
      gap: 2px;
    `

    const hoverLabel = document.createElement('div')
    hoverLabel.style.cssText = 'font-size: 11px; text-align: center; margin-top: 4px; color: var(--fsdx-text-secondary); height: 16px;'
    hoverLabel.textContent = '0 × 0'
    this.panel.appendChild(hoverLabel)

    for (let r = 0; r < maxRows; r++) {
      for (let c = 0; c < maxCols; c++) {
        const cell = document.createElement('div')
        cell.style.cssText = `
          width: ${cellSize}px;
          height: ${cellSize}px;
          border: 1px solid var(--fsdx-border);
          border-radius: 2px;
          cursor: pointer;
          background: var(--fsdx-bg);
        `

        const highlight = (row: number, col: number) => {
          hoverLabel.textContent = `${row + 1} × ${col + 1}`
          const cells = grid.children
          for (let i = 0; i < cells.length; i++) {
            const cr = Math.floor(i / maxCols)
            const cc = i % maxCols
            ;(cells[i] as HTMLElement).style.background =
              cr <= row && cc <= col ? 'var(--fsdx-primary-light)' : 'var(--fsdx-bg)'
          }
        }

        cell.addEventListener('mouseenter', () => highlight(r, c))
        cell.addEventListener('click', () => {
          this.onInsert?.(r + 1, c + 1)
          this.hide()
        })

        grid.appendChild(cell)
      }
    }

    this.panel.appendChild(grid)
  }
}
