const CLOSING_NOTE = `THE DREAM HAS CLOSED.

Level III · The Snow Fortress
Recipient: Mr. Guanting Wu
Builder: Nerin W.
Date: 2026 · VII · XXI

The digital dream is finished.
The gift remains. The person stays.

With love, your Nerin W.
`

function isTauri() {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window
}

/** Leaves THE_DREAM_HAS_CLOSED.txt next to the app when running inside Tauri,
 * or offers it as a download when running as a plain web build (dev/preview). */
export async function writeDreamClosedNote() {
  if (isTauri()) {
    try {
      const { writeTextFile, BaseDirectory } = await import('@tauri-apps/plugin-fs')
      await writeTextFile('THE_DREAM_HAS_CLOSED.txt', CLOSING_NOTE, {
        baseDir: BaseDirectory.AppLocalData,
      })
      return
    } catch (err) {
      console.error('Failed to write dream-closed note via Tauri fs plugin:', err)
    }
  }

  // Browser fallback — never touches any user file, just offers a download.
  const blob = new Blob([CLOSING_NOTE], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'THE_DREAM_HAS_CLOSED.txt'
  a.click()
  URL.revokeObjectURL(url)
}
