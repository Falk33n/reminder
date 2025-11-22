use tauri::Manager;

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
fn bring_to_front(app: tauri::AppHandle) {
    if let Some(win) = app.get_webview_window("main") {
        // Restore if minimized
        let _ = win.unminimize();
        // Make it appear above all other windows
        let _ = win.set_always_on_top(true);
        // Focus window
        let _ = win.set_focus();
        // Remove always-on-top after a short delay
        let win_clone = win.clone();
        std::thread::spawn(move || {
            std::thread::sleep(std::time::Duration::from_millis(150));
            let _ = win_clone.set_always_on_top(false);
        });
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            greet,
            bring_to_front
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}