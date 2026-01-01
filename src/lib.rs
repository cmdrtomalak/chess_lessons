use wasm_bindgen::prelude::*;
use chess::{Board, ChessMove, Color, Game, MoveGen, Piece, Rank, Square};
use std::str::FromStr;
use serde::{Serialize, Deserialize};

// When the `wee_alloc` feature is enabled, use `wee_alloc` as the global
// allocator.
#[cfg(feature = "wee_alloc")]
#[global_allocator]
static ALLOC: wee_alloc::WeeAlloc = wee_alloc::WeeAlloc::INIT;

#[wasm_bindgen]
extern "C" {
    #[wasm_bindgen(js_namespace = console)]
    fn log(s: &str);
}

#[derive(Serialize, Deserialize)]
pub struct JsMove {
    pub from: String,
    pub to: String,
    pub promotion: Option<String>, // "q", "r", "b", "n"
}

#[derive(Serialize)]
pub struct CapturedPieces {
    pub white: Vec<String>, // Pieces White has lost (e.g. ["p", "n"])
    pub black: Vec<String>, // Pieces Black has lost
}

#[wasm_bindgen]
pub struct ChessEngine {
    game: Game,
    history: Vec<Board>, // Store history for undo
    difficulty: i32,     // 1 = Easy, 2 = Medium, 3 = Hard
}

#[wasm_bindgen]
impl ChessEngine {
    #[wasm_bindgen(constructor)]
    pub fn new() -> ChessEngine {
        console_error_panic_hook::set_once();
        ChessEngine {
            game: Game::new(),
            history: vec![Board::default()],
            difficulty: 2,
        }
    }

    pub fn reset(&mut self) {
        self.game = Game::new();
        self.history = vec![Board::default()];
    }

    pub fn load_fen(&mut self, fen: &str) -> bool {
        match Board::from_str(fen) {
            Ok(board) => {
                self.game = Game::new_with_board(board);
                self.history = vec![board];
                true
            },
            Err(_) => false
        }
    }

    pub fn set_difficulty(&mut self, level: i32) {
        self.difficulty = level;
    }

    pub fn get_fen(&self) -> String {
        format!("{}", self.game.current_position())
    }

    pub fn get_turn(&self) -> String {
        match self.game.current_position().side_to_move() {
            Color::White => "white".to_string(),
            Color::Black => "black".to_string(),
        }
    }

    pub fn is_game_over(&self) -> bool {
        // Simple check: if no legal moves, game is over (checkmate or stalemate)
        // chess crate handles this via MoveGen
        let board = self.game.current_position();
        let iterable = MoveGen::new_legal(&board);
        iterable.len() == 0
    }

    pub fn in_check(&self) -> bool {
        let board = self.game.current_position();
        board.checkers().popcnt() > 0
    }

    // Returns a list of legal destination squares for a given source square index (0-63)
    // 0 = a1, 7 = h1, 63 = h8
    pub fn get_legal_moves_for_square(&self, source_idx: u8) -> Vec<u8> {
        let board = self.game.current_position();
        let source_square = unsafe { Square::new(source_idx) };
        
        let mut moves = Vec::new();
        let iterable = MoveGen::new_legal(&board);
        
        for m in iterable {
            if m.get_source() == source_square {
                moves.push(m.get_dest().to_int());
            }
        }
        moves
    }

    pub fn make_move(&mut self, from_idx: u8, to_idx: u8, promotion: Option<String>) -> bool {
        let board = self.game.current_position();
        let from_sq = unsafe { Square::new(from_idx) };
        let to_sq = unsafe { Square::new(to_idx) };

        let promo_piece = match promotion.as_deref() {
            Some("q") => Some(Piece::Queen),
            Some("r") => Some(Piece::Rook),
            Some("b") => Some(Piece::Bishop),
            Some("n") => Some(Piece::Knight),
            _ => None,
        };

        let m = ChessMove::new(from_sq, to_sq, promo_piece);

        // Validate legality
        let board_moves = MoveGen::new_legal(&board);
        let mut is_legal = false;
        for legal_move in board_moves {
            if legal_move.get_source() == m.get_source() && legal_move.get_dest() == m.get_dest() && legal_move.get_promotion() == m.get_promotion() {
                is_legal = true;
                break;
            }
        }

        if !is_legal {
            // It might be a promotion move where the user didn't specify promotion yet?
            // For now, assume if it's a pawn to last rank, we default to Queen if not specified
            // But strict checking is better.
            
            // Auto-promote to Queen for simplicity if it's a pawn move to back rank
            // and no promo specified.
            if promo_piece.is_none() {
                 let piece_on_from = board.piece_on(from_sq);
                 if let Some(Piece::Pawn) = piece_on_from {
                     let rank = to_sq.get_rank();
                     if (board.side_to_move() == Color::White && rank == Rank::Eighth) ||
                        (board.side_to_move() == Color::Black && rank == Rank::First) {
                            let m_promo = ChessMove::new(from_sq, to_sq, Some(Piece::Queen));
                            if self.game.make_move(m_promo) {
                                self.history.push(self.game.current_position());
                                return true;
                            }
                     }
                 }
            }
            return false;
        }

        if self.game.make_move(m) {
            self.history.push(self.game.current_position());
            return true;
        }
        false
    }

    pub fn undo(&mut self) -> bool {
        // We can't easily "undo" in the `chess::Game` struct directly because it's forward-only optimized usually,
        // but wait, `chess::Game` usually handles history?
        // Actually, the `chess` crate `Game` struct is immutable-ish history or we need to rebuild?
        // The `chess::Game` struct returns `bool` on make_move. 
        // It doesn't have a public `undo` method easily exposed.
        // It's easier to store the history of BOARDS or FENs and rebuild the game state or revert.
        // Or simpler: Just re-play moves?
        // Let's use the history vector of Boards.
        
        if self.history.len() > 1 {
            self.history.pop(); // Remove current state
            // Get the previous state
            if let Some(prev_board) = self.history.last() {
                // We need to reconstruct the `Game` because `Game` tracks 3-fold rep, etc.
                // Reconstructing completely from FEN/Board might lose some complex history (like 3-fold)
                // unless we kept the whole move list.
                // For this simple app, setting position from Board is sufficient.
                
                // Hack: Re-create game from scratch and replay history? 
                // Or just set the board if we don't care deeply about 50-move rule resetting perfectly.
                // Let's rely on a simplified approach: just pop history and create new game with that position.
                // NOTE: This clears move history for 50-move rule potentially, but it's acceptable for a basic web game.
                
                // Better approach:
                // self.game.current_position() is just a Board. 
                // We cannot easily 'set' the board on an existing Game struct in this crate.
                // We have to make a new Game from the Board.
                self.game = Game::new_with_board(*prev_board);
                return true;
            }
        }
        false
    }

    pub fn make_random_move(&mut self) -> bool {
        let board = self.game.current_position();
        let mut iterable = MoveGen::new_legal(&board);
        if let Some(m) = iterable.next() {
            if self.game.make_move(m) {
                self.history.push(self.game.current_position());
                return true;
            }
        }
        false
    }

    pub fn make_ai_move(&mut self) -> bool {
        let board = self.game.current_position();
        let depth = match self.difficulty {
            1 => 1,
            2 => 3, 
            3 => 4,
            _ => 2,
        };

        // If simple depth 1 or random
        if depth == 1 {
            return self.make_random_move();
        }

        let (best_move, _score) = minimax(&board, depth, i32::MIN + 1, i32::MAX - 1, board.side_to_move());
        
        if let Some(m) = best_move {
            if self.game.make_move(m) {
                self.history.push(self.game.current_position());
                return true;
            }
        }
        false
    }
}

// Simple Minimax
fn minimax(board: &Board, depth: i32, mut alpha: i32, mut beta: i32, player: Color) -> (Option<ChessMove>, i32) {
    if depth == 0 {
        return (None, evaluate_board(board, player));
    }

    let legal_moves = MoveGen::new_legal(board);
    if legal_moves.len() == 0 {
        // Checkmate or Stale mate
        if board.checkers().popcnt() > 0 {
            // Checkmate - terrible for current player
            return (None, -100000 - depth); // Prefer faster mates
        } else {
            // Stalemate - draw
            return (None, 0);
        }
    }

    let mut best_move = None;
    let mut best_val = i32::MIN + 1;

    // Simple move ordering: captures first? 
    // `chess` crate MoveGen is already somewhat efficient, but not ordered by capture.
    // For this demo, no sorting.

    for m in legal_moves {
        let new_board = board.make_move_new(m);
        // Opponent's turn now, so we want to minimize their result
        // But minimax usually alternates. 
        // Here we use Negamax simplified: return -minimax
        
        // Wait, standard minimax:
        // We want to MAXimize our score.
        // Recursive call gets the score for the OPPONENT.
        // So we want the move that MINIMIZES the opponent's best score.
        // Or simply negate the result if using negamax.
        // Let's stick to standard max/min for clarity or negamax. 
        // Negamax is easier: score = -minimax(...).
        
        let (_, val) = minimax(&new_board, depth - 1, -beta, -alpha, !player);
        let val = -val;

        if val > best_val {
            best_val = val;
            best_move = Some(m);
        }
        
        alpha = alpha.max(val);
        if alpha >= beta {
            break; // Beta Cutoff
        }
    }

    (best_move, best_val)
}

fn evaluate_board(board: &Board, color: Color) -> i32 {
    // Simple material count
    let mut score = 0;
    
    let w_pawns = board.pieces(Piece::Pawn) & board.color_combined(Color::White);
    let w_knights = board.pieces(Piece::Knight) & board.color_combined(Color::White);
    let w_bishops = board.pieces(Piece::Bishop) & board.color_combined(Color::White);
    let w_rooks = board.pieces(Piece::Rook) & board.color_combined(Color::White);
    let w_queens = board.pieces(Piece::Queen) & board.color_combined(Color::White);
    
    let b_pawns = board.pieces(Piece::Pawn) & board.color_combined(Color::Black);
    let b_knights = board.pieces(Piece::Knight) & board.color_combined(Color::Black);
    let b_bishops = board.pieces(Piece::Bishop) & board.color_combined(Color::Black);
    let b_rooks = board.pieces(Piece::Rook) & board.color_combined(Color::Black);
    let b_queens = board.pieces(Piece::Queen) & board.color_combined(Color::Black);

    score += 100 * (w_pawns.popcnt() as i32 - b_pawns.popcnt() as i32);
    score += 320 * (w_knights.popcnt() as i32 - b_knights.popcnt() as i32);
    score += 330 * (w_bishops.popcnt() as i32 - b_bishops.popcnt() as i32);
    score += 500 * (w_rooks.popcnt() as i32 - b_rooks.popcnt() as i32);
    score += 900 * (w_queens.popcnt() as i32 - b_queens.popcnt() as i32);

    // Positional tweaks could go here (center control etc), but skipping for brevity.

    if color == Color::White {
        score
    } else {
        -score
    }
}
