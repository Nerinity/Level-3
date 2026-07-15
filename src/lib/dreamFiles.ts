import PRODUCT_INTRO_CN from '@/assets/text/LEVEL_III_Product_Intro_CN.txt?raw'

function isTauri() {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window
}

async function saveTextFile(name: string, content: string) {
  if (isTauri()) {
    try {
      const { writeTextFile, BaseDirectory } = await import('@tauri-apps/plugin-fs')
      await writeTextFile(name, content, { baseDir: BaseDirectory.Desktop })
      return
    } catch (err) {
      console.error(`Failed to write ${name} to the Desktop:`, err)
    }
  }

  // Browser fallback — never touches any user file, just offers a download.
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

/** Leaves two identical copies on the recipient's Desktop when the dream
 * closes — THE_DREAM_HAS_CLOSED.txt and LEVEL_III_Product_Intro_CN.txt both
 * carry the full written introduction (PRD section 15, "01 · 文字版介绍").
 * In a plain browser preview (no Tauri), both are offered as downloads instead. */
export async function writeDreamClosedNote() {
  await saveTextFile('THE_DREAM_HAS_CLOSED.txt', PRODUCT_INTRO_CN)
  await saveTextFile('LEVEL_III_Product_Intro_CN.txt', PRODUCT_INTRO_CN)
}
