// Tarot Tauri backend.
// Kept minimal; reading logic lives in the TypeScript core. Add commands here
// later for persistence (saved readings, journal entries, custom decks, etc.).

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
