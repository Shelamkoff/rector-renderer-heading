// @ts-check
import { headingDataSchema } from '@shelamkoff/rector-model/shared/blockSchemas/heading.js'
import { registerBundledRendererStyle } from '@shelamkoff/rector-model/renderer/bundledStyles.js'

const styles = registerBundledRendererStyle(new URL('./styles.css?no-inline', import.meta.url).href)

/**
 * Heading block renderer for the Rector document format.
 * Block type: 'heading' (not 'header')
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} _locale
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').HeadingBlock>}
 */
export function createHeaderRenderer(classPrefix, _locale) {
  return {
    type: 'heading',
    schema: headingDataSchema,
    styles: [styles],

    /**
     * @param {import('@shelamkoff/rector-model/shared/blockDataTypes.js').HeadingBlock} block
     * @param {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').InlineParser} parseInline
     * @returns {HTMLElement}
     */
    render(block, parseInline, context = { ownerDocument: globalThis.document }) {
      const { level, text } = block.data

      const heading = context.ownerDocument.createElement(`h${level}`)
      heading.className = `${classPrefix}-header ${classPrefix}-header--level-${level}`
      heading.appendChild(parseInline(text))

      return heading
    },
  }
}
