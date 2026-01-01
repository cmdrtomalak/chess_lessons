// Lesson Data Structure
export const lessonData = {
    basics: [
        {
            id: 'pawn_move',
            title: "1. The Pawn",
            description: "Pawns move forward one square at a time, but on their very first move, they can choose to move two squares.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [{ from: "e2", to: "e4", text: "Move the pawn at e2 two squares forward to e4." }]
        },
        {
            id: 'pawn_capture',
            title: "2. Pawn Captures",
            description: "Unlike moving, pawns capture diagonally one square forward.",
            setupFen: "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
            moves: [{ from: "e4", to: "d5", text: "Capture the black pawn on d5 with your pawn on e4." }]
        },
        {
            id: 'rook_move',
            title: "3. The Rook",
            description: "Rooks move in straight lines—forward, backward, left, or right—as far as they want.",
            // Added Kings to satisfy FEN validator
            setupFen: "7k/8/8/8/3R4/8/8/7K w - - 0 1",
            moves: [{ from: "d4", to: "d8", text: "Move the Rook all the way to the top of the board (d8)." }]
        },
        {
            id: 'bishop_move',
            title: "4. The Bishop",
            description: "Bishops move diagonally as far as they want. They always stay on the same color square.",
            setupFen: "k7/8/8/8/3B4/8/8/7K w - - 0 1",
            moves: [{ from: "d4", to: "h8", text: "Move the Bishop to the corner (h8)." }]
        },
        {
            id: 'queen_move',
            title: "5. The Queen",
            description: "The Queen is the most powerful piece. She combines the powers of the Rook and Bishop.",
            setupFen: "7k/8/8/8/3Q4/8/8/7K w - - 0 1",
            moves: [{ from: "d4", to: "a1", text: "Move the Queen to the bottom-left corner (a1)." }]
        },
        {
            id: 'knight_move',
            title: "6. The Knight",
            description: "Knights move in an 'L' shape: two squares in one direction and then one square perpendicular. They can jump over other pieces.",
            setupFen: "7k/8/8/8/3N4/8/8/7K w - - 0 1",
            moves: [{ from: "d4", to: "e6", text: "Jump the Knight to e6." }]
        },
        {
            id: 'king_move',
            title: "7. The King",
            description: "The King is the most important piece but can only move one square in any direction.",
            setupFen: "7k/8/8/8/4K3/8/8/8 w - - 0 1",
            moves: [{ from: "e4", to: "e5", text: "Move the King one step forward." }]
        },
        {
            id: 'pawn_promotion',
            title: "8. Pawn Promotion",
            description: "When a pawn reaches the other side of the board, it can become any other piece (usually a Queen).",
            setupFen: "7k/P7/8/8/8/8/8/7K w - - 0 1",
            moves: [{ from: "a7", to: "a8", text: "Move the pawn to the last rank to promote it!" }]
        },
        {
            id: 'en_passant',
            title: "9. En Passant",
            description: "A special pawn capture. If an enemy pawn moves two squares and lands beside yours, you can capture it as if it moved only one.",
            setupFen: "rnbqkbnr/ppppp1pp/8/4Pp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 1",
            moves: [{ from: "e5", to: "f6", text: "Capture the pawn 'en passant' on f6." }]
        },
        {
            id: 'castling_short',
            title: "10. Castling (Kingside)",
            description: "Move your King two squares towards the Rook to get it to safety.",
            setupFen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
            moves: [{ from: "e1", to: "g1", text: "Castle Kingside (0-0)." }]
        },
        {
            id: 'castling_long',
            title: "11. Castling (Queenside)",
            description: "You can also castle the other way, known as 'Long Castling'.",
            setupFen: "r3kbnr/ppp1pppp/2nq4/3p4/3P4/2NQ4/PPP1PPPP/R3KBNR w KQkq - 0 1",
            moves: [{ from: "e1", to: "c1", text: "Castle Queenside (0-0-0)." }]
        },
        {
            id: 'check',
            title: "12. Giving Check",
            description: "A 'Check' is when you attack the enemy King. They must respond immediately.",
            setupFen: "7k/8/8/8/8/8/3R4/K7 w - - 0 1",
            moves: [{ from: "d2", to: "h2", text: "Move the Rook to h2 to check the King!", arrows: [{ from: "d2", to: "h2", color: "blue" }, { from: "h2", to: "h8", color: "red" }] }]
        },
        {
            id: 'escape_move',
            title: "13. Escaping Check (Move)",
            description: "If your King is in check, you can move out of the way.",
            setupFen: "7k/8/8/8/8/8/4r3/4K3 w - - 0 1",
            moves: [{ from: "e1", to: "f1", text: "Move the King to f1 to escape check." }]
        },
        {
            id: 'escape_block',
            title: "14. Escaping Check (Block)",
            description: "You can also block the check with another piece.",
            setupFen: "7k/8/8/8/8/8/4r3/3BK3 w - - 0 1",
            moves: [{ from: "d1", to: "e2", text: "Block the Rook's check with your Bishop." }]
        },
        {
            id: 'escape_capture',
            title: "15. Escaping Check (Capture)",
            description: "The best defense is often to capture the attacking piece!",
            setupFen: "7k/8/8/8/8/5N2/4r3/4K3 w - - 0 1",
            moves: [{ from: "e1", to: "e2", text: "Capture the attacking Rook with your King." }]
        },
        {
            id: 'fork',
            title: "16. The Fork",
            description: "A Fork is when one piece attacks two enemy pieces at the same time.",
            setupFen: "7k/2q5/8/8/5N2/8/8/7K w - - 0 1",
            moves: [{ from: "f4", to: "g6", text: "Move the Knight to g6 to fork the King and Queen!", arrows: [{ from: "g6", to: "h8", color: "red" }, { from: "g6", to: "c7", color: "red" }] }]
        },
        {
            id: 'pin',
            title: "17. The Pin",
            description: "A Pin prevents a piece from moving because it would expose a more valuable piece (like the King).",
            setupFen: "4k3/8/8/8/1b6/2N5/3K4/8 w - - 0 1",
            moves: [{ from: "d2", to: "d3", text: "Try to move the Knight... you can't! Move the King out of the pin.", arrows: [{ from: "b4", to: "d2", color: "green" }] }]
        },
        {
            id: 'skewer',
            title: "18. The Skewer",
            description: "A Skewer is like a reverse pin. You attack a valuable piece, forcing it to move, exposing a piece behind it.",
            setupFen: "7k/7q/8/7K/8/8/8/7R w - - 0 1",
            moves: [{ from: "h1", to: "h5", text: "Move the Rook to h5. The Queen must block or move, but you'll win it anyway!", arrows: [{ from: "h5", to: "h7", color: "red" }, { from: "h5", to: "h8", color: "red", style: "dashed" }] }]
        },
        {
            id: 'discovered_attack',
            title: "19. Discovered Attack",
            description: "Moving one piece out of the way to reveal an attack by another piece.",
            setupFen: "7k/8/8/3r4/8/2B5/3R4/K7 w - - 0 1",
            moves: [{ from: "c3", to: "a5", text: "Move the Bishop to a5. This reveals the Rook's attack on the Black Rook!" }]
        },
        {
            id: 'rook_mate',
            title: "20. Rook Checkmate",
            description: "Checkmate with a Rook and King against a King.",
            setupFen: "3k4/3P4/3K4/8/8/8/8/6R1 w - - 0 1", 
            moves: [{ from: "g1", to: "g8", text: "Move Rook to g8 for Checkmate!" }]
        }
    ],
    openings: [
        {
            id: 'italian_game',
            title: "The Italian Game",
            description: "A classic opening that focuses on rapid development and control of the center.",
            strategy: "This opening focuses on controlling the center quickly with pawns and pieces. The Bishop on c4 eyes the weak f7 square, creating immediate tactical threats.",
            plans: "Try to castle kingside early. Look to play d3 and c3 to build a strong pawn center. Keep an eye out for opportunities to jump your Knight to g5 to attack f7!",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "e2", to: "e4", text: "White opens by controlling the center with the King's Pawn." },
                { from: "e7", to: "e5", text: "Black responds symmetrically, challenging the center." },
                { from: "g1", to: "f3", text: "Knight develops, attacking e5 and preparing to castle.", arrows: [{ from: "f3", to: "e5", color: "red" }] },
                { from: "b8", to: "c6", text: "Black defends the e5 pawn and develops a knight." },
                { from: "f1", to: "c4", text: "The defining move of the Italian Game! The Bishop eyes the weak f7 square.", arrows: [{ from: "c4", to: "f7", color: "red" }] }
            ]
        },
        {
            id: 'queens_gambit',
            title: "Queen's Gambit",
            description: "One of the oldest and most solid openings. White offers a pawn to gain better control of the center.",
            strategy: "White fights for the center by offering a wing pawn (c4). If Black takes it, White can often regain it later while dominating the center.",
            plans: "Develop your knights naturally. Use the open c-file for your Rook. Often you will push e4 later to fully control the center of the board.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "d2", to: "d4", text: "White opens with the Queen's pawn, controlling d4 and c5." },
                { from: "d7", to: "d5", text: "Black matches white in the center." },
                { from: "c2", to: "c4", text: "The Gambit! White offers the c-pawn to distract Black's center pawn." }
            ]
        },
        {
            id: 'ruy_lopez',
            title: "Ruy Lopez",
            description: "Also known as the Spanish Game, one of the most popular openings at all levels.",
            strategy: "White puts immediate pressure on Black's defender of the center (the Knight on c6). It leads to complex, strategic games.",
            plans: "Prepare to castle. You can play a slow game, building up pressure. Eventually, you often want to play c3 and d4 to challenge the center.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "e2", to: "e4", text: "Open with e4." },
                { from: "e7", to: "e5", text: "Black responds e5." },
                { from: "g1", to: "f3", text: "Knight to f3." },
                { from: "b8", to: "c6", text: "Knight to c6." },
                { from: "f1", to: "b5", text: "Bishop to b5 attacks the knight defending the e5 pawn." }
            ]
        },
        {
            id: 'sicilian_defense',
            title: "Sicilian Defense",
            description: "The most popular response to 1. e4, leading to unbalanced and exciting positions.",
            strategy: "Black fights for the center from the flank (c5) instead of symmetrically. This creates imbalance and winning chances for both sides.",
            plans: "As Black, fight for the d4 square. Expand on the queenside with moves like ...a6 and ...b5. Be ready for a sharp tactical battle!",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "e2", to: "e4", text: "White plays e4." },
                { from: "c7", to: "c5", text: "The Sicilian! Black fights for d4 from the wing." }
            ]
        },
            {
            id: 'french_defense',
            title: "French Defense",
            description: "A solid and resilient defense against 1. e4.",
            strategy: "Black accepts a cramped position in the opening to create a super-solid structure.",
            plans: "Attack White's pawn chain with moves like ...c5 and ...f6. Be careful with your light-squared Bishop, which can get trapped behind your pawns.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "e2", to: "e4", text: "White plays e4." },
                { from: "e7", to: "e6", text: "The French Defense. Preparing d5." },
                { from: "d2", to: "d4", text: "White takes the center." },
                { from: "d7", to: "d5", text: "Black challenges the center immediately." }
            ]
        },
            {
            id: 'caro_kann',
            title: "Caro-Kann Defense",
            description: "A solid positional defense, similar to the French but the bishop isn't blocked.",
            strategy: "Extremely solid. Like the French, it supports d5, but the light-squared bishop isn't trapped.",
            plans: "Develop your pieces solidly. Eventually strike at the center with ...c5. This opening often leads to favorable endgames for Black.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "e2", to: "e4", text: "White plays e4." },
                { from: "c7", to: "c6", text: "The Caro-Kann. Supporting a future d5 push." },
                { from: "d2", to: "d4", text: "White takes the center." },
                { from: "d7", to: "d5", text: "Black strikes at the center." }
            ]
        },
        {
            id: 'kings_indian',
            title: "King's Indian Defense",
            description: "A hypermodern opening where Black allows White to build a center to attack it later.",
            strategy: "Black lets White occupy the center with pawns, planning to attack it later from the flanks.",
            plans: "Castle kingside quickly. Push ...e5 to challenge the center. Often leads to Black launching a massive kingside pawn storm against the White King.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "d2", to: "d4", text: "White plays d4." },
                { from: "g8", to: "f6", text: "Black develops the knight." },
                { from: "c2", to: "c4", text: "White grabs space." },
                { from: "g7", to: "g6", text: "Black prepares to fianchetto the bishop." }
            ]
        },
        {
            id: 'nimzo_indian',
            title: "Nimzo-Indian Defense",
            description: "A highly respected defense preventing White from playing e4 freely.",
            strategy: "Black controls the vital e4 square not with a pawn, but by pinning the White Knight.",
            plans: "Play flexibly. Try to double White's pawns on the c-file. Control the dark squares. This is a favorite of world champions.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "d2", to: "d4", text: "White plays d4." },
                { from: "g8", to: "f6", text: "Black develops." },
                { from: "c2", to: "c4", text: "White expands." },
                { from: "e7", to: "e6", text: "Black prepares d5 or Bb4." },
                { from: "b1", to: "c3", text: "White develops." },
                { from: "f8", to: "b4", text: "The Nimzo-Indian! Pinning the knight." }
            ]
        },
        {
            id: 'scandinavian',
            title: "Scandinavian Defense",
            description: "A direct challenge to White's center.",
            strategy: "Black immediately challenges White's e4 pawn, forcing an open game.",
            plans: "Develop quickly. You can often castle queenside for sharp play. Keep pressure on White's d4 pawn.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "e2", to: "e4", text: "White plays e4." },
                { from: "d7", to: "d5", text: "The Scandinavian. Immediate confrontation." },
                { from: "e4", to: "d5", text: "White captures." },
                { from: "d8", to: "d5", text: "Queen recaptures (Main Line)." }
            ]
        },
            {
            id: 'london_system',
            title: "London System",
            description: "A system opening for White that can be played against almost anything.",
            strategy: "White plays the same solid setup regardless of what Black does. Very easy to learn and hard to crack.",
            plans: "Plant a Knight on e5. Attack on the kingside if Black castles there. Keep your dark-squared Bishop active outside the pawn chain.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "d2", to: "d4", text: "White plays d4." },
                { from: "d7", to: "d5", text: "Black responds." },
                { from: "c1", to: "f4", text: "The London Bishop! Controlling e5." }
            ]
        },
        {
            id: 'fools_mate',
            title: "Fool's Mate",
            description: "The fastest possible checkmate in chess.",
            strategy: "This isn't a strategy to use, but a warning! Neglecting King safety can lose the game instantly.",
            plans: "Never move your f-pawn (f2 or f7) early in the game unless you know exactly what you are doing. It exposes your King's weak diagonal.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "f2", to: "f3", text: "White plays a weak move." },
                { from: "e7", to: "e5", text: "Black opens lines." },
                { from: "g2", to: "g4", text: "White blunders." },
                { from: "d8", to: "h4", text: "Checkmate!" }
            ]
        }
    ],
    middlegame: [
        {
            id: 'center_control',
            title: "1. Control the Center",
            description: "The most fundamental strategy. Pieces in the center control more squares.",
            strategy: "Central control restricts your opponent and gives your pieces maximum mobility.",
            plans: "Keep pawns on e4/d4. Place Knights on f3/c3. Don't let your opponent push you back.",
            setupFen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "e2", to: "e4", text: "Place a pawn in the center to control d5 and f5." },
                { from: "d7", to: "d5", text: "Black fights back." },
                { from: "g1", to: "f3", text: "Develop the Knight towards the center." }
            ]
        },
        {
            id: 'develop_pieces',
            title: "2. Piece Development",
            description: "Get your Knights and Bishops off the back rank early!",
            strategy: "Undeveloped pieces are useless. Speed is key in the opening and early middlegame.",
            plans: "Move every minor piece once before moving any piece twice. Connect your Rooks.",
            setupFen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "g1", to: "f3", text: "Knights usually come out before Bishops." },
                { from: "b8", to: "c6", text: "Black develops a Knight." },
                { from: "f1", to: "c4", text: "Bishop to an active square controlling the center." }
            ]
        },
        {
            id: 'king_safety',
            title: "3. King Safety (Castle Early)",
            description: "Don't leave your King in the center where it's vulnerable to attack.",
            strategy: "A King in the center blocks your Rooks and is a target for enemy attacks.",
            plans: "Castle within the first 10 moves. Keep the pawns in front of your castled King unmoved if possible.",
            setupFen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
            moves: [
                { from: "e1", to: "g1", text: "Castle early to tuck the King away behind pawns." }
            ]
        },
        {
            id: 'knight_outpost',
            title: "4. The Knight Outpost",
            description: "A Knight on a protected square in enemy territory is very powerful.",
            strategy: "Knights are short-range pieces. Placing them forward on 'outposts' (squares where they can't be attacked by pawns) makes them incredibly annoying.",
            plans: "Identify weak squares in the enemy camp. Maneuver your Knight there. Support it with a pawn.",
            setupFen: "r2q1rk1/ppp2ppp/2n2n2/3p4/3P4/2N2N2/PPP2PPP/R2Q1RK1 w - - 0 1",
            moves: [
                { from: "c3", to: "e2", text: "Maneuver the Knight..." },
                { from: "f8", to: "e8", text: "Black plays natural move." },
                { from: "e2", to: "f4", text: "Knight heading to d3 or e5?" },
                { from: "c8", to: "g4", text: "Black pins." },
                { from: "f3", to: "e5", text: "The Outpost! A Knight on e5 supported by a pawn is a monster." }
            ]
        },
        {
            id: 'bad_bishop',
            title: "5. Good vs Bad Bishop",
            description: "A 'Bad Bishop' is blocked by its own pawns. Trade it off or open the diagonal.",
            strategy: "Bishops need open diagonals. If your pawns are on the same color as your Bishop, they block it.",
            plans: "Trade your bad bishop for an enemy Knight or Good Bishop. Or, move your pawns to the opposite color.",
            setupFen: "8/8/3k4/3p4/3P4/3B4/8/3K4 w - - 0 1",
            moves: [
                { from: "d3", to: "b1", text: "This Bishop is 'bad' because its own pawn on d4 blocks it. Try to maneuver it." }
            ]
        },
        {
            id: 'open_file',
            title: "6. Control Open Files",
            description: "Rooks love open files (columns with no pawns).",
            strategy: "Rooks are long-range pieces. They are most powerful when they have a clear line of sight.",
            plans: "Double your rooks on an open file to dominate it. Invade the 7th rank to attack enemy pawns.",
            setupFen: "r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1",
            moves: [
                { from: "a1", to: "d1", text: "Move the Rook to the open d-file to control it." }
            ]
        },
        {
            id: 'pawn_chain',
            title: "7. The Pawn Chain",
            description: "Pawns protecting each other diagonally form a strong chain. The base of the chain is critical.",
            strategy: "In this French Defense structure, the pawn chain d4-e5 defines the game. White has space on the kingside, Black on the queenside.",
            plans: "Maintain the chain. If Black attacks d4 with ...c5, support it with c3. Do not let the center collapse.",
            setupFen: "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
            moves: [
                { from: "e4", to: "e5", text: "Advance the e-pawn to e5! This cramps Black's position and establishes the d4-e5 chain." },
                { from: "c7", to: "c5", text: "Black immediately strikes at the base of your pawn chain (d4)." },
                { from: "c2", to: "c3", text: "Support the d4 pawn with c3. Now your pawns form a solid chain: c3-d4-e5." }
            ]
        },
            {
            id: 'fork_trick',
            title: "8. Tactical Fork",
            description: "Look for loose pieces to fork with a Knight or Pawn.",
            strategy: "Tactics like forks win material instantly. Always look for undefended pieces.",
            plans: "Scan the board for geometric patterns where two enemy pieces are on the same color, reachable by a Knight.",
            setupFen: "r1bqk2r/pppp1ppp/2n2n2/4p3/1b2P3/2NP1N2/PPP2PPP/R1BQKB1R w KQkq - 0 1",
            moves: [
                    { from: "c3", to: "d5", text: "Centralize the Knight." },
                    { from: "f6", to: "d5", text: "Black captures." },
                    { from: "e4", to: "d5", text: "Pawn fork! Attacking Knight on c6 and potentially other targets?" } // Actually standard exchange here
            ]
        },
        {
            id: 'battery',
            title: "9. The Battery",
            description: "Lining up two pieces (like Queen and Bishop) on a diagonal to attack.",
            strategy: "Two pieces are stronger than one. A battery creates immense pressure on a specific target.",
            plans: "Align your Queen and Bishop towards the enemy King. Look for checkmate threats.",
            setupFen: "rnbqk2r/pppp1ppp/5n2/4p3/1bB1P3/2N5/PPPP1PPP/R1BQK1NR w KQkq - 0 1",
            moves: [
                { from: "d1", to: "f3", text: "Lining up Queen... maybe not best battery." },
                // Better battery:
                { from: "f3", to: "g3", text: "Attacking g7." }
            ]
        },
        {
            id: 'overloading',
            title: "10. Overloading",
            description: "Distracting a piece that is defending too many things.",
            strategy: "A piece can usually only do one job well. If it has to defend two things, it's overloaded.",
            plans: "Identify the critical defender. Attack one of the things it protects to force it away from the other.",
            setupFen: "3r2k1/5ppp/8/8/8/2B5/3R4/4Q1K1 w - - 0 1",
            moves: [
                { from: "d2", to: "d8", text: "Rook takes Rook. If Black recaptures, they lose back rank protection!" }
            ]
        },
        {
            id: 'zugzwang',
            title: "11. Zugzwang",
            description: "A situation where any move you make weakens your position.",
            strategy: "Sometimes, having the move is a disadvantage. Force your opponent to ruin their own position.",
            plans: "Restrict your opponent's useful moves. Wait for them to run out of good options.",
            setupFen: "8/8/8/8/3k4/3P4/3K4/8 w - - 0 1",
            moves: [
                    { from: "d2", to: "c2", text: "White moves. Now Black MUST move away from the pawn, letting White promote." }
            ]
        },
        {
            id: 'Greek_gift',
            title: "12. Greek Gift Sacrifice",
            description: "Sacrificing a Bishop on h7/h2 to expose the enemy King.",
            strategy: "Sacrificing material is risky but can lead to a checkmate if the enemy King is exposed.",
            plans: "Calculate carefully! Ensure you have follow-up pieces (Knight, Queen) to join the attack after the sacrifice.",
            setupFen: "r1bq1rk1/ppp2ppp/2n1pn2/3p4/3P4/2NBPN2/PPP2PPP/R2QK2R w KQ - 0 1",
            moves: [
                { from: "d3", to: "h7", text: "Bxh7+! The classic sacrifice to open up the King." }
            ]
        }
    ],
    endgames: [
        {
            id: 'back_rank_mate',
            title: "1. Back Rank Mate",
            description: "The most common checkmate pattern. The King is trapped behind its own pawns.",
            strategy: "Always give your King 'luft' (air) by moving a pawn in the endgame to prevent this.",
            setupFen: "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
            moves: [{ from: "a1", to: "a8", text: "Deliver checkmate on the back rank!" }]
        },
        {
            id: 'ladder_mate',
            title: "2. Ladder Mate",
            description: "Using two major pieces (like Rooks) to push the King to the edge of the board.",
            strategy: "Coordination is key. One piece cuts off the King, the other delivers the check.",
            setupFen: "4k3/R7/1R6/8/8/8/8/8 w - - 0 1",
            moves: [{ from: "b6", to: "b8", text: "The 'a' rook cuts off the escape. Deliver mate with the 'b' rook." }]
        },
        {
            id: 'queen_king_mate',
            title: "3. Queen & King Mate",
            description: "The Queen forces the King to the edge, supported by her own King.",
            strategy: "The Queen is powerful but needs the King's help to deliver checkmate.",
            setupFen: "7k/8/5K2/2Q5/8/8/8/8 w - - 0 1",
            moves: [{ from: "c5", to: "g7", text: "Move the Queen to g7 for a 'Kiss of Death' mate, protected by the King." }]
        },
        {
            id: 'smothered_mate',
            title: "4. Smothered Mate",
            description: "A spectacular mate where a Knight checkmates a King surrounded by its own pieces.",
            strategy: "Knights can jump over pieces. This makes them deadly when the enemy King is crowded.",
            setupFen: "6rk/7p/8/4N3/8/8/8/7K w - - 0 1",
            moves: [{ from: "e5", to: "f7", text: "Jump the Knight to f7. The King has no room to move!" }]
        },
        {
            id: 'arabian_mate',
            title: "5. Arabian Mate",
            description: "A unique mating pattern using a Rook and Knight working together.",
            strategy: "Rook + Knight is a powerful attacking duo. The Knight protects the Rook and covers escape squares.",
            setupFen: "7k/R7/5N2/8/8/8/8/7K w - - 0 1",
            moves: [{ from: "a7", to: "h7", text: "The Knight at f6 protects h7 and covers g8. Deliver mate with the Rook." }]
        },
        {
            id: 'anastasia_mate',
            title: "6. Anastasia's Mate",
            description: "A Knight traps the King against the side of the board, while a Rook delivers the final blow.",
            strategy: "Using the opponent's own pieces to block their escape is a common tactical theme.",
            setupFen: "5r1k/6p1/5N2/8/8/8/8/R6K w - - 0 1",
            moves: [{ from: "a1", to: "h1", text: "Slide the Rook to the h-file. The Knight covers escape squares." }]
        },
        {
            id: 'anderssen_mate',
            title: "7. Anderssen's Mate",
            description: "A Rook mate supported by a pawn (named after Adolf Anderssen).",
            strategy: "Even a humble pawn can be the decisive supporter in a checkmate net.",
            setupFen: "6k1/6P1/5K2/8/8/8/8/7R w - - 0 1",
            moves: [{ from: "h1", to: "h8", text: "The pawn covers g8. The King covers f7. Deliver mate with the Rook." }]
        },
        {
            id: 'greco_mate',
            title: "8. Greco's Mate",
            description: "A Bishop cuts off the King's escape while a Rook delivers checkmate.",
            strategy: "Bishops control long diagonals. Use them to snip off escape routes for the King.",
            setupFen: "2B2k2/5P2/8/8/8/8/8/7R w - - 0 1",
            moves: [{ from: "h1", to: "h8", text: "The Bishop at c8 covers the escape. Rook to h8!" }]
        },
        {
            id: 'lolli_mate',
            title: "9. Lolli's Mate",
            description: "A Queen mate supported by an advanced pawn.",
            strategy: "A pawn on the 6th rank is a dagger in the heart of the enemy position.",
            setupFen: "6k1/5p1p/5PpQ/8/8/8/8/7K w - - 0 1",
            moves: [{ from: "h6", to: "g7", text: "The pawn on f6 supports the Queen on g7." }]
        },
        {
            id: 'epaulette_mate',
            title: "10. Epaulette Mate",
            description: "The enemy King is blocked on both sides by its own Rooks (looking like epaulettes).",
            strategy: "Look for 'bad' pieces that restrict the King's movement instead of helping it.",
            setupFen: "4rkr1/8/3Q4/8/8/8/8/7K w - - 0 1",
            moves: [{ from: "d6", to: "f6", text: "Queen to f6. The King cannot move sideways because of his own Rooks." }]
        },
        {
            id: 'swallow_tail_mate',
            title: "11. Swallow's Tail Mate",
            description: "The King is trapped by his own pieces diagonally behind him.",
            strategy: "Another example of the King being suffocated by his own defenders.",
            setupFen: "8/8/3r1r2/4k3/2Q5/8/8/7K w - - 0 1", 
            moves: [{ from: "c4", to: "e4", text: "Deliver checkmate with the Queen!" }] 
        },
            {
            id: 'scholar_mate_end',
            title: "12. Scholar's Mate",
            description: "The classic 4-move checkmate (Opening Trap).",
            strategy: "Attacking f7 is the most common theme in e4 openings.",
            setupFen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
            moves: [{ from: "h5", to: "f7", text: "Bishop covers f7. Queen takes pawn for mate!" }]
        }
    ]
};
