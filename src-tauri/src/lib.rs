use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};

const BUNDLE_IDENTIFIER: &str = "com.nerinw.level3";

/// Pure path/validation logic, separated from `current_exe()` and the actual
/// spawn so it can be exercised in tests against a fake exe path — never
/// touches user/JS-supplied input, only ever the executable's own path.
///
/// 1. Resolve the bundle root by walking up from `Contents/MacOS/<exe>`.
/// 2. Require the resolved path to literally end in `.app`.
/// 3. Require `Contents/Info.plist` to exist inside it.
/// 4. Require that Info.plist to contain *our own* bundle identifier.
fn resolve_own_bundle(exe: &Path) -> Result<PathBuf, String> {
    let bundle_path = exe
        .parent() // Contents/MacOS
        .and_then(|p| p.parent()) // Contents
        .and_then(|p| p.parent()) // <Name>.app
        .ok_or("could not resolve bundle root from executable path")?
        .to_path_buf();

    let looks_like_app_bundle = bundle_path.extension().is_some_and(|ext| ext == "app");
    if !looks_like_app_bundle {
        return Err(format!("refusing to self-destruct: {bundle_path:?} is not a .app bundle"));
    }

    let info_plist_path = bundle_path.join("Contents/Info.plist");
    let plist_contents = std::fs::read_to_string(&info_plist_path)
        .map_err(|e| format!("refusing to self-destruct: could not read {info_plist_path:?}: {e}"))?;
    if !plist_contents.contains(BUNDLE_IDENTIFIER) {
        return Err("refusing to self-destruct: bundle identifier mismatch".into());
    }

    Ok(bundle_path)
}

fn spawn_delayed_rm(bundle_path: &Path) -> Result<(), String> {
    let bundle_str = bundle_path.to_string_lossy();
    let escaped = bundle_str.replace('\'', r"'\''");
    let script = format!("sleep 2 && rm -rf '{escaped}'");

    Command::new("/bin/sh")
        .arg("-c")
        .arg(script)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn()
        .map_err(|e| e.to_string())?;

    Ok(())
}

/// Schedules the running .app bundle for deletion a couple seconds from now,
/// via a detached `rm -rf` that outlives this process. In dev builds the
/// executable isn't inside a `.app` bundle at all, so `resolve_own_bundle`
/// fails closed automatically — this is a no-op outside a real release build.
#[tauri::command]
fn self_destruct() -> Result<(), String> {
    if cfg!(debug_assertions) {
        return Err("self_destruct is disabled in dev builds".into());
    }
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let bundle_path = resolve_own_bundle(&exe)?;
    spawn_delayed_rm(&bundle_path)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  tauri::Builder::default()
    .plugin(tauri_plugin_fs::init())
    .plugin(tauri_plugin_opener::init())
    .invoke_handler(tauri::generate_handler![self_destruct])
    .setup(|app| {
      if cfg!(debug_assertions) {
        app.handle().plugin(
          tauri_plugin_log::Builder::default()
            .level(log::LevelFilter::Info)
            .build(),
        )?;
      }
      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;

    fn make_fake_bundle(root: &Path, name: &str, identifier: Option<&str>) -> PathBuf {
        let bundle = root.join(name);
        let macos_dir = bundle.join("Contents/MacOS");
        fs::create_dir_all(&macos_dir).unwrap();
        if let Some(id) = identifier {
            fs::write(
                bundle.join("Contents/Info.plist"),
                format!(
                    "<?xml version=\"1.0\"?><plist><dict><key>CFBundleIdentifier</key><string>{id}</string></dict></plist>"
                ),
            )
            .unwrap();
        }
        fs::write(macos_dir.join("app"), b"fake binary").unwrap();
        bundle
    }

    #[test]
    fn accepts_a_genuine_own_bundle() {
        let tmp = std::env::temp_dir().join(format!("level3-test-ok-{}", std::process::id()));
        let bundle = make_fake_bundle(&tmp, "LEVEL III.app", Some(BUNDLE_IDENTIFIER));
        let exe = bundle.join("Contents/MacOS/app");

        let resolved = resolve_own_bundle(&exe).expect("should resolve a genuine bundle");
        assert_eq!(resolved, bundle);

        fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn rejects_path_that_is_not_dot_app() {
        let tmp = std::env::temp_dir().join(format!("level3-test-notapp-{}", std::process::id()));
        let bundle = make_fake_bundle(&tmp, "LEVEL III.not-an-app", Some(BUNDLE_IDENTIFIER));
        let exe = bundle.join("Contents/MacOS/app");

        let result = resolve_own_bundle(&exe);
        assert!(result.is_err(), "must refuse a non-.app path");

        fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn rejects_missing_info_plist() {
        let tmp = std::env::temp_dir().join(format!("level3-test-noplist-{}", std::process::id()));
        let bundle = make_fake_bundle(&tmp, "LEVEL III.app", None);
        let exe = bundle.join("Contents/MacOS/app");

        let result = resolve_own_bundle(&exe);
        assert!(result.is_err(), "must refuse when Info.plist is missing");

        fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn rejects_mismatched_bundle_identifier() {
        let tmp = std::env::temp_dir().join(format!("level3-test-wrongid-{}", std::process::id()));
        let bundle = make_fake_bundle(&tmp, "LEVEL III.app", Some("com.someone.else"));
        let exe = bundle.join("Contents/MacOS/app");

        let result = resolve_own_bundle(&exe);
        assert!(result.is_err(), "must refuse a bundle identifier that isn't ours");

        fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn end_to_end_delete_only_targets_the_resolved_bundle() {
        let tmp = std::env::temp_dir().join(format!("level3-test-e2e-{}", std::process::id()));
        let bundle = make_fake_bundle(&tmp, "LEVEL III.app", Some(BUNDLE_IDENTIFIER));
        let sibling = make_fake_bundle(&tmp, "Untouched.app", Some("com.someone.else"));
        let exe = bundle.join("Contents/MacOS/app");

        let resolved = resolve_own_bundle(&exe).unwrap();
        spawn_delayed_rm(&resolved).unwrap();

        assert!(bundle.exists(), "bundle should still exist immediately (delete is delayed)");
        std::thread::sleep(std::time::Duration::from_millis(3500));
        assert!(!bundle.exists(), "bundle should be gone after the delay");
        assert!(sibling.exists(), "sibling directory must never be touched");

        fs::remove_dir_all(&tmp).ok();
    }
}
