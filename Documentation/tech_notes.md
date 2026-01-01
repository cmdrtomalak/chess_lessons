# Technical Notes & Design Overview

This document is intended for beginner-to-intermediate programmers who want to understand the architecture of this WASM Chess application, how the pieces fit together, and how to start contributing or modifying it.

## 1. High-Level Architecture

The application follows a classic **Frontend-Backend** split, but both run entirely within the user's browser.

*   **Frontend (JavaScript/HTML/CSS):** Handles user input (clicks, drags), rendering (drawing the board and pieces), audio, and the "Lesson" logic.
*   **Backend (Rust/WASM):** Handles the "heavy lifting" of Chess logic: board representation, rule validation (is this move legal?), and Artificial Intelligence (AI).

### Why this split?
*   **Performance:** Rust is extremely fast. Calculating AI moves (looking ahead 3-4 turns) requires checking thousands of possibilities per second. JavaScript can do this, but Rust does it more efficiently.
*   **Correctness:** The `chess` crate in Rust is a battle-tested library that ensures we don't accidentally allow illegal moves (like moving a King into check).

---

## 2. The Backend: Rust (`src/lib.rs`)

The Rust code is the "Source of Truth". It knows the state of the board.

### Key Dependencies
*   **`chess` crate:** Provides the core structs like `Board`, `Game`, `Piece`, `Color`, and `MoveGen` (move generator).
*   **`wasm-bindgen`:** The magic glue that lets Rust talk to JavaScript.

### Core Struct: `ChessEngine`
This struct is exposed to JavaScript. It wraps the `chess::Game` state.

```rust
#[wasm_bindgen]
pub struct ChessEngine {
    game: Game,             // The actual chess game state
    history: Vec<Board>,    // A list of past board states (used for "Undo")
    difficulty: i32,        // AI strength setting
}
```

### Key Functions
*   **`get_fen()`**: Returns the current board state as a "FEN string" (a standard text notation for chess positions). The frontend uses this string to know where to draw pieces.
*   **`make_move(from, to, promotion)`**: Attempts to move a piece. It validates if the move is legal using `MoveGen`.
*   **`make_ai_move()`**: Runs the AI. It uses a **Minimax Algorithm** (see below) to pick the best move for the computer.
*   **`get_legal_moves_for_square(index)`**: Returns a list of valid destination squares for a piece at `index`. Used by the frontend to show blue dots/hints.

### The AI (Minimax)
The AI uses a standard **Minimax algorithm with Alpha-Beta Pruning**.
1.  **Tree Search:** It simulates moves into the future. "If I go here, they might go there..."
2.  **Evaluation:** It scores positions based on material (Queen = 900, Pawn = 100, etc.).
3.  **Alpha-Beta:** This is an optimization. If the AI finds a move that is clearly "too good" for the opponent (meaning the AI would never let it happen), it stops searching that branch early to save time.

---

## 3. The Frontend: JavaScript (`index.html` & `js/`)

The frontend is responsible for the **Game Loop** and **User Experience**.

### `index.html`
Contains the `<canvas>` for drawing and the UI overlay (HTML buttons). It imports the WASM module.

### State Management
The JS side maintains a `gameState` object to track UI-specific things that the Rust backend doesn't care about:
*   `draggedPiece`: Which piece is currently following the mouse?
*   `activeLesson`: Are we currently in a tutorial?
*   `currentArrows`: List of arrows to draw (for lessons).

### Rendering (`draw()` function)
We use the HTML5 Canvas API. The drawing loop works like this:
1.  **Clear Screen.**
2.  **Draw Board:** Draw 64 squares (light/dark).
3.  **Draw Highlights:** Draw the "last move" (yellow) or "selected square" (purple).
4.  **Draw Pieces:**
    *   We request the FEN string from the Rust backend: `engine.get_fen()`.
    *   We parse this string (e.g., "rnbqk...") to place Unicode chess characters (♔, ♛, etc.) on the board.
    *   We add a slight shadow to make them "pop".
5.  **Draw Overlay:** Draw arrows or dragged pieces on top.

### Audio System
We use the **Web Audio API** to generate sounds synthetically. This means we don't need to load `.mp3` files.
*   `playTone(freq, type, duration)`: Creates a simple beep or boop.
*   We combine these tones to make "wood tap" sounds (Triangle wave) or "success" jingles (Major chord).

---

## 4. The Lesson System (`js/lessonData.js`)

Lessons are defined as data, not code. This makes it easy to add new ones.

**Structure of a Lesson:**
```javascript
{
    id: 'italian_game',
    title: "The Italian Game",
    setupFen: "rnbqk...", // Starting position (optional)
    moves: [
        { 
            from: "e2", 
            to: "e4", 
            text: "Control the center!", 
            arrows: [{ from: "e2", to: "e4", color: "green" }] 
        },
        // ... more steps
    ]
}
```

The `advanceLesson()` function in `index.html` reads this data step-by-step.
*   **Even Steps (0, 2, 4):** Wait for the **Player** to make the move. If they drag the wrong piece, show an error.
*   **Odd Steps (1, 3, 5):** The **Computer** automatically plays its response after a short delay.

---

## 5. How to Get Started

### Prerequisites
*   **Rust**: Install via [rustup.rs](https://rustup.rs).
*   **WASM-Pack**: `cargo install wasm-pack`.
*   **Python 3**: For running a local server.

### Workflow
1.  **Modify Rust Code**: Edit `src/lib.rs`.
2.  **Compile**: Run `wasm-pack build --target web`. This creates the `.wasm` file and JS wrapper in `pkg/`.
3.  **Modify JS Code**: Edit `index.html` or `js/*.js`.
4.  **Test**: Run `python3 -m http.server 8080` and refresh your browser.

### Suggested "Starter Tasks"
1.  **Add a new Lesson:** Open `js/lessonData.js` and try adding a "Scholar's Mate" lesson using the `arrows` feature.
2.  **Change AI Personality:** In `src/lib.rs`, modify the `evaluate_board` function. Maybe make the AI love Knights (give them a higher score) or hate moving its King.
3.  **Visual Tweak:** In `index.html`, change the board colors in the `draw()` function or try to draw circles instead of squares for valid move hints.

## 6. Common Pitfalls
*   **Coordinate Systems:**
    *   **Canvas:** (0,0) is Top-Left.
    *   **Chess FEN:** Rank 8 is the *first* row string.
    *   **Rust `chess` crate:** Index 0 is often a1 (Bottom-Left).
    *   *Watch out for `7 - row` conversions!*
*   **WASM Panics:** If the Rust code crashes (panics), the JS console will show a vague error "unreachable executed". Check the console output; we enabled `console_error_panic_hook` to help debug this.
