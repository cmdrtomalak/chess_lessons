# WASM Chess: Interactive Lessons & Game

A modern, lightweight Chess application running entirely in the browser using WebAssembly. It combines a robust Rust-based chess engine with an interactive HTML5/Canvas frontend, featuring a complete Chess AI and a comprehensive interactive lesson system.

## Features

### 🎮 Play Modes
*   **Human vs Computer:** Challenge the built-in AI engine with adjustable difficulty levels (Easy, Medium, Hard).
*   **Human vs Human:** Play locally against a friend on the same device.

### 📚 Interactive Lessons
A built-in curriculum to take you from beginner to advanced:
*   **Basics & Rules:** Learn how pieces move, En Passant, Castling, and Checks.
*   **Famous Openings:** Interactive tutorials on the Italian Game, Queen's Gambit, Sicilian Defense, and more.
*   **Middlegame Strategy:** Tactics like Forks, Pins, Skewers, and Discovered Attacks.
*   **Endgames:** Master essential checkmate patterns (Ladder Mate, Smothered Mate, etc.).

**Lesson Features:**
*   **Interactive Board:** You don't just read; you make the moves on the board.
*   **Visual Guides:** Dynamic arrows and highlights show you plans and threats.
*   **Smart Feedback:** Immediate visual and audio feedback if you make a wrong move.

### 🎨 Visuals & Audio
*   **Procedural Graphics:** High-quality, scalable rendering using HTML5 Canvas.
*   **Synth Audio:** Custom sound effects for moves, captures, checks, and lessons generated in real-time (no external files needed).
*   **Responsive Design:** Resizes to fit any screen, from desktop to mobile.

## Tech Stack

*   **Core Engine:** [Rust](https://www.rust-lang.org/) (using the `chess` crate) compiled to WebAssembly.
*   **Frontend:** Vanilla JavaScript (ES Modules) & HTML5 Canvas.
*   **Build Tool:** `wasm-pack`.

## Getting Started

### Prerequisites
*   [Rust & Cargo](https://rustup.rs/)
*   [wasm-pack](https://rustwasm.github.io/wasm-pack/installer/)

### Building & Running

1.  **Build the WASM backend:**
    ```bash
    wasm-pack build --target web
    ```

2.  **Serve the application:**
    Since this uses ES modules, you must serve it via a local web server (opening `index.html` directly won't work).
    
    Using Python (pre-installed on most systems):
    ```bash
    python3 -m http.server 8080
    ```

3.  **Play:**
    Open your browser to `http://localhost:8080`.

## Development

*   `src/lib.rs`: Rust backend logic (AI, Move Validation, Game State).
*   `index.html`: Main entry point, UI overlay, and rendering loop.
*   `js/lessonData.js`: Content definitions for all interactive lessons.
*   `pkg/`: Generated WASM binaries (do not edit directly).

## License

MIT License
