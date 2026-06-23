// 自定义缩进扩展，通过 CSS padding-left 实现段落缩进
import { Extension } from '@tiptap/core'

export interface IndentOptions {
  /** 允许缩进的节点类型，默认作用于 paragraph 和 heading */
  types: string[]
  /** 每次缩进增加的像素值 */
  indentStep: number
  /** 最大缩进层级 */
  maxIndent: number
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    indent: {
      /** 增加缩进 */
      indent: () => ReturnType
      /** 减少缩进 */
      outdent: () => ReturnType
    }
  }
}

const Indent = Extension.create<IndentOptions>({
  name: 'indent',

  addOptions() {
    return {
      types: ['paragraph', 'heading'],
      indentStep: 32,
      maxIndent: 10,
    }
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          indent: {
            default: 0,
            parseHTML: (element) => {
              const level = (element as HTMLElement).getAttribute('data-indent')
              return level ? parseInt(level, 10) : 0
            },
            renderHTML: (attributes) => {
              const level = attributes.indent || 0
              const pixelIndent = level * this.options.indentStep
              if (pixelIndent === 0) {
                return {}
              }
              return {
                'data-indent': level,
                style: `padding-left: ${pixelIndent}px`,
              }
            },
          },
        },
      },
    ]
  },

  addCommands() {
    return {
      indent:
        () =>
        ({ commands, state }) => {
          const { selection } = state
          const { $from } = selection
          const node = $from.node()
          const typeNames = this.options.types

          if (typeNames.indexOf(node.type.name) === -1) {
            return false
          }

          const currentIndent = (node.attrs.indent || 0) + 1
          if (currentIndent > this.options.maxIndent) {
            return false
          }

          return commands.updateAttributes(node.type.name, {
            indent: currentIndent,
          })
        },
      outdent:
        () =>
        ({ commands, state }) => {
          const { selection } = state
          const { $from } = selection
          const node = $from.node()
          const typeNames = this.options.types

          if (typeNames.indexOf(node.type.name) === -1) {
            return false
          }

          const currentIndent = (node.attrs.indent || 0) - 1
          if (currentIndent < 0) {
            return false
          }

          return commands.updateAttributes(node.type.name, {
            indent: Math.max(currentIndent, 0),
          })
        },
    }
  },

  addKeyboardShortcuts() {
    return {
      Tab: () => this.editor.commands.indent(),
      'Shift-Tab': () => this.editor.commands.outdent(),
    }
  },
})

export default Indent
