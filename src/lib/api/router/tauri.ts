import { invoke } from "@tauri-apps/api/core";

export async function showWindowOnTop() {
  await invoke("bring_to_front");
}
