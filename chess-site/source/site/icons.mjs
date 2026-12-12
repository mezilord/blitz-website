// Chess-piece icons: renders of the real particle pieces from the 3D scene
// (same geometry, shader and palette), made by tools/render-icons.py.
// All six share one scale and base line, so they read as a set.
const NAMES = ['Pawn', 'Rook', 'Knight', 'Bishop', 'Queen', 'King'];
export const pieceIcon = (name, cls = 'pc') =>
  NAMES.includes(name)
    ? `<img class="${cls}" src="/assets/pieces/${name.toLowerCase()}.webp" alt="" width="320" height="400" loading="lazy" decoding="async" />`
    : '';
export const PIECE_NAMES = NAMES;
