# AGENTS.md

## Project Overview
This repository contains a WASM-based Chess game written in Rust (backend) and HTML/JS (frontend). It uses the `chess` crate for logic and `wasm-bindgen` for interop.

## Build & Test Commands

### Rust / WASM
- **Build for Web:** `wasm-pack build --target web`
- **Run Tests:** `cargo test`
- **Run Single Test:** `cargo test -- test_name_substring`
- **Lint:** `cargo clippy`
- **Format:** `cargo fmt`

### Frontend
- **Serve Locally:** `python3 -m http.server 8080`
- Access at: `http://localhost:8080`

## Code Style & Conventions

### Rust
- **Formatting:** Follow standard `rustfmt` guidelines. 4-space indentation.
- **Naming:**
  - Structs/Enums: `PascalCase`
  - Functions/Variables: `snake_case`
  - Constants: `SCREAMING_SNAKE_CASE`
- **Imports:** Group imports by crate. Use explicit imports over glob imports (`*`) except for preludes.
- **Error Handling:** 
  - Use `Result<T, E>` for recoverable errors.
  - Use `Option<T>` for values that might be missing.
  - Avoid `unwrap()` in production code; use `expect()` with a message or `?` operator.
  - For WASM interop, return `Result<JsValue, JsValue>` if JS exception handling is needed.
- **WASM Interop:**
  - Mark public structs/impls with `#[wasm_bindgen]`.
  - Use `console_error_panic_hook` for better panic traces in browser console.
  - Keep the WASM boundary "thin": pass simple data types (numbers, strings) where possible.

### JavaScript / HTML
- **Formatting:** 4-space indentation or standard JS style.
- **Modern JS:** Use ES6+ features (modules, async/await, const/let).
- **Canvas:** 
  - Use `requestAnimationFrame` for the game loop.
  - Ensure responsiveness by handling resize events.
- **Assets:** Prefer procedural generation or SVG paths/unicode over external raster images to keep the project self-contained.

## Architecture
- **Core Logic:** strictly in Rust (`src/lib.rs`).
- **UI/Rendering:** strictly in JS (`index.html`).
- **State Management:** Rust holds the authoritative `Game` state and `History`. JS queries it for rendering.
