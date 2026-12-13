/**
 * Heading block renderer for the Rector document format.
 * Block type: 'heading' (not 'header')
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} _locale
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').HeadingBlock>}
 */
export function createHeaderRenderer(classPrefix: string, _locale: Record<string, import("@shelamkoff/rector-model/shared/localeTypes.js").LocaleValue>): import("@shelamkoff/rector-model/renderer/runtimeTypes.js").BlockRendererDefinition<import("@shelamkoff/rector-model/shared/blockDataTypes.js").HeadingBlock>;
