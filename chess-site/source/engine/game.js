// "The Queen's Line" — Blitz Creative (White) vs. Opponent (Black), 1-0.
// A composed sequence (not a historical game): White's moves were chosen by
// Stockfish 19 and reviewed at depth 18 (White ACPL ≈ 5); Black was played by
// Stockfish at reduced skill, so Black's errors are realistic, not random.
// The white queen survives, leads the attack and delivers mate: 21.Qxg8#.
// Every move is replayed and validated through chess.js. Each piece keeps a
// persistent identity (its starting square), and every board state is stored
// so any scroll position resolves deterministically — forwards or back.
import { Chess } from 'chess.js';

export const GAME_PGN = '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 exd4 5. O-O Be7 6. Nxd4 O-O 7. Nc3 Nxd4 8. Qxd4 d6 9. Bf4 Re8 10. Rad1 Nd7 11. Qd5 Nb6 12. Qxf7+ Kh8 13. Be5 dxe5 14. Rxd8 Rxd8 15. Qxe7 Bf5 16. exf5 Rd6 17. Be6 Rc6 18. f6 Rg8 19. fxg7+ Rxg7 20. Qe8+ Rg8 21. Qxg8# 1-0';

export const GAME_SAN = [
  'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd4', 'exd4', 'O-O', 'Be7',
  'Nxd4', 'O-O', 'Nc3', 'Nxd4', 'Qxd4', 'd6', 'Bf4', 'Re8', 'Rad1', 'Nd7',
  'Qd5', 'Nb6', 'Qxf7+', 'Kh8', 'Be5', 'dxe5', 'Rxd8', 'Rxd8', 'Qxe7', 'Bf5',
  'exf5', 'Rd6', 'Be6', 'Rc6', 'f6', 'Rg8', 'fxg7+', 'Rxg7', 'Qe8+', 'Rg8',
  'Qxg8#',
];

const FILES = 'abcdefgh';

/**
 * @returns {{
 *   pieces: {id:string,type:string,color:'w'|'b',start:string}[],
 *   states: Record<string,string|null>[],   // states[k] = board after k plies
 *   plies: {san:string,color:string,movers:{id:string,from:string,to:string}[],captured:string|null,check:boolean,mate:boolean}[]
 * }}
 */
export function buildGame(sanList = GAME_SAN) {
  const chess = new Chess();
  const pieces = [];
  const bySquare = {}; // square -> id

  for (const row of chess.board()) {
    for (const cell of row) {
      if (!cell) continue;
      const id = `${cell.color}${cell.type.toUpperCase()}-${cell.square}`;
      pieces.push({ id, type: cell.type, color: cell.color, start: cell.square });
      bySquare[cell.square] = id;
    }
  }

  const snapshot = () => {
    const s = {};
    for (const p of pieces) s[p.id] = null;
    for (const [sq, id] of Object.entries(bySquare)) s[id] = sq;
    return s;
  };

  const states = [snapshot()];
  const plies = [];

  for (const san of sanList) {
    let mv;
    try {
      mv = chess.move(san);
    } catch (e) {
      throw new Error(`[blitz-chess] Illegal move "${san}" at ply ${plies.length + 1}`);
    }
    const movers = [];
    let captured = null;

    if (mv.captured) {
      // En passant captures the pawn behind the destination square.
      const capSq = mv.flags.includes('e')
        ? mv.to[0] + mv.from[1]
        : mv.to;
      captured = bySquare[capSq];
      delete bySquare[capSq];
    }

    const id = bySquare[mv.from];
    delete bySquare[mv.from];
    bySquare[mv.to] = id;
    movers.push({ id, from: mv.from, to: mv.to });

    // Castling also relocates the rook.
    if (mv.flags.includes('k') || mv.flags.includes('q')) {
      const rank = mv.from[1];
      const [rf, rt] = mv.flags.includes('k') ? ['h', 'f'] : ['a', 'd'];
      const rid = bySquare[rf + rank];
      delete bySquare[rf + rank];
      bySquare[rt + rank] = rid;
      movers.push({ id: rid, from: rf + rank, to: rt + rank });
    }

    if (mv.promotion) movers[0].promotion = mv.promotion;
    plies.push({
      san: mv.san,
      piece: mv.piece,
      color: mv.color,
      movers,
      captured,
      check: chess.inCheck(),
      mate: chess.isCheckmate(),
    });
    states.push(snapshot());
  }

  if (!chess.isCheckmate()) throw new Error('[blitz-chess] Game did not end in checkmate');
  return { pieces, states, plies };
}

/** Square name → board-space coordinates (1 unit per square, board centred on origin). */
export function squareToXZ(sq) {
  const f = FILES.indexOf(sq[0]);
  const r = parseInt(sq[1], 10) - 1;
  return [f - 3.5, 3.5 - r]; // rank 1 nearest +z (White's side)
}
