# WASM Chess Game Development Plan

## 1. Project Setup
- [ ] Initialize Rust library project `wasm-chess`
- [ ] Configure `Cargo.toml` with `wasm-bindgen`, `web-sys`, `js-sys`, and `chess` crate dependencies.
- [ ] Set up build pipeline using `wasm-pack`.

## 2. Chess Engine (Rust Backend)
- [ ] **Core Logic**: Use the `chess` crate for move validation, board state, and legal move generation.
- [ ] **Game State Manager**:
    - Wrap the board in a struct that maintains move history (for undo).
    - Handle turn management (White/Black).
- [ ] **AI Opponent**:
    - Implement a Minimax algorithm with Alpha-Beta pruning.
    - Create adjustable depth/evaluation functions for "Difficulty Levels" (Easy, Medium, Hard).
    - Expose an `ai_make_move` function.

## 3. WASM Interface (Public API)
- [ ] Expose `GameState` struct to JavaScript.
- [ ] Methods:
    - `new()`: Initialize game.
    - `get_board_fen()`: Return current board state.
    - `make_move(from, to)`: Attempt a user move.
    - `undo()`: Revert last move (or pair of moves vs AI).
    - `get_legal_moves(square)`: For UI highlighting.
    - `reset()`: Start over.
    - `set_difficulty(level)`: Adjust AI depth.

## 4. Frontend (HTML/JS/Canvas)
- [ ] **HTML Structure**:
    - Full-screen canvas (`<canvas id="chess-board">`).
    - UI Overlay for controls (New Game, Undo, Difficulty Select, Mode Select).
- [ ] **Asset Management**:
    - Use SVG data URIs or canvas path drawing for realistic-looking Chess pieces (High-res vectors).
    - Procedurally generate wood texture for the board tiles.
- [ ] **Input Handling**:
    - Mouse Down: Pick up piece (calculate grid coordinates).
    - Mouse Move: Drag piece (visual feedback).
    - Mouse Up: Drop piece (attempt move via WASM).
- [ ] **Game Loop**:
    - Render loop using `requestAnimationFrame`.
    - Handle resize events for full-screen responsiveness.

## 5. Polish & Features
- [ ] **Visual Feedback**: Highlight source square, destination square, and "last move" indicators.
- [ ] **Undo Logic**: Ensure undo works correctly for Human vs Human (1 step) and Human vs Computer (2 steps).
