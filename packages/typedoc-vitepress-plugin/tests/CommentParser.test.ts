import { describe, it, expect } from 'vitest'
import { CommentParser } from '../src/CommentParser'
import { DeclarationReflection, ReflectionKind, Comment } from 'typedoc'

const makeComment = (summary: string, blockTags: Array<{ tag: string; text: string }> = []) => ({
  summary: summary ? [{ kind: 'text', text: summary }] : [],
  blockTags: blockTags.map(({ tag, text }) => ({
    tag,
    content: [{ kind: 'text', text }],
  })),
})

describe('CommentParser', () => {
  describe('getCategory / getModuleTag', () => {
    it('extracts category and module from block tags', () => {
      const reflection = {
        comment: makeComment('', [
          { tag: '@category', text: 'Utilities' },
          { tag: '@module', text: 'HTTP' },
        ]),
      } as unknown as DeclarationReflection
      expect(CommentParser.getCategory(reflection)).toBe('Utilities')
      expect(CommentParser.getModuleTag(reflection)).toBe('HTTP')
    })

    it('extracts category from signatures', () => {
      const reflection = {
        signatures: [{ comment: makeComment('', [{ tag: '@category', text: 'Network' }]) }],
      } as unknown as DeclarationReflection
      expect(CommentParser.getCategory(reflection)).toBe('Network')
    })

    it('returns null when tags missing', () => {
      const reflection = {
        comment: makeComment('', [{ tag: '@param', text: 'x' }]),
      } as unknown as DeclarationReflection
      expect(CommentParser.getCategory(reflection)).toBeNull()
      expect(CommentParser.getModuleTag(reflection)).toBeNull()
    })
  })

  describe('getModule', () => {
    it('extracts module name after module: prefix from @memberof', () => {
      const reflection = {
        comment: makeComment('', [{ tag: '@memberof', text: 'module:common/format' }]),
      } as unknown as DeclarationReflection
      expect(CommentParser.getModule(reflection)).toBe('common/format')
    })

    it('extracts @func tag text', () => {
      const reflection = {
        comment: makeComment('', [{ tag: '@func', text: '文件大小格式化工具' }]),
      } as unknown as DeclarationReflection
      expect(CommentParser.getModule(reflection, '@func')).toBe('文件大小格式化工具')
    })
  })

  describe('getFullDescription', () => {
    it('combines summary, @description and @remarks without duplicates', () => {
      const reflection = {
        comment: makeComment('Short description', [
          { tag: '@description', text: 'Detailed description' },
          { tag: '@remarks', text: 'Extra remarks' },
        ]),
      } as unknown as DeclarationReflection
      expect(CommentParser.getFullDescription(reflection)).toBe(
        'Short description\n\nDetailed description\n\nExtra remarks'
      )
    })

    it('supports comment on signatures', () => {
      const reflection = {
        name: 'fn',
        kind: ReflectionKind.Function,
        signatures: [{ comment: makeComment('Signature description') }],
      } as unknown as DeclarationReflection
      expect(CommentParser.getFullDescription(reflection)).toBe('Signature description')
    })

    it('falls back to @func tag then default text', () => {
      const withFunc = {
        name: 'fn',
        kind: ReflectionKind.Function,
        comment: makeComment('', [{ tag: '@func', text: '工具函数' }]),
      } as unknown as DeclarationReflection
      expect(CommentParser.getFullDescription(withFunc)).toBe('工具函数')

      const noComment = {
        name: 'MyFunction',
        kind: ReflectionKind.Function,
      } as unknown as DeclarationReflection
      expect(CommentParser.getFullDescription(noComment)).toBe('MyFunction function')
    })
  })

  describe('getFunctionDescription', () => {
    it('extracts @func / @function tag text', () => {
      const reflection = {
        comment: makeComment('', [{ tag: '@func', text: 'Creates a new user。' }]),
      } as unknown as DeclarationReflection
      expect(CommentParser.getFunctionDescription(reflection)).toBe('Creates a new user')
    })

    it('falls back to the first summary line', () => {
      const reflection = {
        comment: makeComment('数组查找增强\n更多说明'),
      } as unknown as DeclarationReflection
      expect(CommentParser.getFunctionDescription(reflection)).toBe('数组查找增强')
    })

    it('returns null when no description available', () => {
      const reflection = {
        comment: makeComment('', [{ tag: '@param', text: 'param description' }]),
      } as unknown as DeclarationReflection
      expect(CommentParser.getFunctionDescription(reflection)).toBeNull()
    })
  })
})
