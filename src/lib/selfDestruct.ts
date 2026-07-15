function isTauri() {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window
}

/** Asks the Rust side to schedule the .app bundle for deletion a couple
 * seconds from now. No-op outside the packaged Tauri app (browser preview,
 * dev builds) — see the strict checks in src-tauri/src/lib.rs. Failures are
 * logged, never surfaced to the recipient; the dream still closes normally
 * either way. */
export async function scheduleSelfDestruct() {
  if (!isTauri()) return
  try {
    const { invoke } = await import('@tauri-apps/api/core')
    await invoke('self_destruct')
  } catch (err) {
    console.error('self_destruct not triggered:', err)
  }
}
