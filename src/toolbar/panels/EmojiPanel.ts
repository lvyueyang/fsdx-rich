// Unicode emoji 网格选择面板
import { DropdownPanel } from './DropdownPanel'

/** Unicode emoji 列表 */
const EMOJIS = [
  '😀','😃','😄','😁','😆','😅','🤣','😂',
  '😊','😇','🙂','😉','😌','😍','🥰','😘',
  '😗','😙','😚','😋','😛','😜','🤪','😝',
  '🤗','🤭','🤫','🤔','🤐','🤨','😐','😑',
  '😶','😏','😒','🙄','😬','😮','🤥','😌',
  '😪','😴','😷','🤒','🤕','🤢','🤮','🥵',
  '👍','👎','👏','🙌','🤝','💪','✌️','🤞',
  '❤️','🧡','💛','💚','💙','💜','🖤','🤍',
  '⭐','🌟','✨','💫','🔥','💧','🌈','☀️',
  '🎉','🎊','🎈','🎂','🍰','🎁','🏆','🥇',
  '✅','❌','⚠️','🚫','💡','📌','📎','🔗',
  '🏠','🏢','🏥','🏫','🚗','✈️','🚀','⛵',
]

export class EmojiPanel extends DropdownPanel {
  /** emoji 选择回调 */
  private onSelect: ((emoji: string) => void) | null = null

  constructor() {
    super()
    this.render()
  }

  setOnSelect(callback: (emoji: string) => void): void {
    this.onSelect = callback
  }

  private render(): void {
    this.panel.className = 'fsdx-emoji-panel'
    this.panel.style.cssText = `
      display: none;
      background: var(--fsdx-panel-bg);
      border: 1px solid var(--fsdx-panel-border);
      border-radius: var(--fsdx-panel-radius);
      padding: 8px;
      box-shadow: var(--fsdx-panel-shadow);
      max-width: 288px;
    `

    this.panel.innerHTML = ''

    const grid = document.createElement('div')
    grid.style.cssText = `
      display: grid;
      grid-template-columns: repeat(8, 32px);
      gap: 2px;
    `

    EMOJIS.forEach((emoji) => {
      const cell = document.createElement('div')
      cell.textContent = emoji
      cell.style.cssText = `
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        cursor: pointer;
        border-radius: 4px;
        user-select: none;
      `
      cell.addEventListener('mouseenter', () => {
        cell.style.background = 'var(--fsdx-bg-hover)'
      })
      cell.addEventListener('mouseleave', () => {
        cell.style.background = ''
      })
      cell.addEventListener('click', () => {
        this.onSelect?.(emoji)
        this.hide()
      })
      grid.appendChild(cell)
    })

    this.panel.appendChild(grid)
  }
}
