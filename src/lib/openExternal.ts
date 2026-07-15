const BRICKLINK_STUDIO_URL = 'https://www.bricklink.com/v3/studio/edit.page?idModel=836091'
const STUDIO_FILE_NAME = 'Inception Dream III.io'

function isTauri() {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window
}

export async function openBrickLinkStudio() {
  if (isTauri()) {
    const { openUrl } = await import('@tauri-apps/plugin-opener')
    await openUrl(BRICKLINK_STUDIO_URL)
    return
  }
  window.open(BRICKLINK_STUDIO_URL, '_blank', 'noopener,noreferrer')
}

/** Opens the bundled BrickLink Studio (.io) project file in whatever app the
 * OS has associated with it. Only available inside the packaged Tauri app —
 * there is no equivalent local-file access in a plain browser preview. */
export async function openStudioFile(): Promise<boolean> {
  if (!isTauri()) return false
  const { resolveResource } = await import('@tauri-apps/api/path')
  const { openPath } = await import('@tauri-apps/plugin-opener')
  const path = await resolveResource(`resources/${STUDIO_FILE_NAME}`)
  await openPath(path)
  return true
}

export const isStudioFileAvailable = isTauri
