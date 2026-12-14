import { studyFonts } from './fonts/study-fonts.mjs'

export const HEBREW_FONT_KEY = 'hebrew-five:hebrew-font:v1'
export const DEFAULT_HEBREW_FONT = 'NotoSans'
export const HEBREW_FONTS = studyFonts

// Preserve the style of choices saved by the previous three-option selector.
const legacyIds = new Map([['sans', 'NotoSans'], ['serif', 'NotoSerif'], ['script', 'DanaYad']])

export function getHebrewFont(id) {
  const currentId = legacyIds.get(id) || id
  return studyFonts.find((font) => font.id === currentId)
    || studyFonts.find((font) => font.id === DEFAULT_HEBREW_FONT)
}
