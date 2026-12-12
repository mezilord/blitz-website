// Chess-piece line icons (24×24, stroke 1.5, currentColor). One per service.
const BASE = '<rect x="6" y="18" width="12" height="2.6" rx=".9"/>';
const P = {
  Pawn: `<circle cx="12" cy="6.4" r="2.6"/><path d="M9.4 10.4h5.2M10.7 10.4c-.2 3.1-1.4 5.5-3.1 7.6h8.8c-1.7-2.1-2.9-4.5-3.1-7.6"/>`,
  Rook: `<path d="M7.5 10h9V4.5h-2v2H13v-2h-2v2H9.5v-2h-2z"/><path d="M8.7 10L8 18M15.3 10l.7 8"/>`,
  Knight: `<path d="M8 18c0-2.9 1.6-4.4 3.3-5.6.5-.4.4-1.1-.2-1.2l-1.9.5c-1 .3-2-.1-2.5-1l-.4-.8c-.3-.6-.2-1.3.3-1.8l3.1-3c.4-.4.7-1 .8-1.6L10.8 2.8l1.5 1.6c3 .3 5.3 2.9 5.3 6V18"/><circle cx="10.4" cy="7.6" r=".55" fill="currentColor" stroke="none"/>`,
  Bishop: `<circle cx="12" cy="3.9" r="1.2"/><path d="M12 5.2C9.8 6.8 8.6 8.6 8.6 10.4c0 1.5 1 2.6 2.2 2.9h2.4c1.2-.3 2.2-1.4 2.2-2.9 0-1.8-1.2-3.6-3.4-5.2z"/><path d="M13.5 7.7l-1.9 2.3M9.4 13.3h5.2M10.6 13.3c-.2 1.9-1 3.4-2.1 4.7h7c-1.1-1.3-1.9-2.8-2.1-4.7"/>`,
  Queen: `<circle cx="5.6" cy="6.6" r="1.1"/><circle cx="12" cy="4.6" r="1.1"/><circle cx="18.4" cy="6.6" r="1.1"/><path d="M7.6 15.6L6 7.9l3.6 3.4L12 5.9l2.4 5.4 3.6-3.4-1.6 7.7z"/><path d="M8.1 15.6L7.5 18M15.9 15.6l.6 2.4"/>`,
  King: `<path d="M12 2.4v4M10.1 4.3h3.8"/><path d="M12 6.6c-2.6 0-4.5 1.5-4.5 3.5 0 1.4.8 2.5 1.5 3.4h6c.7-.9 1.5-2 1.5-3.4 0-2-1.9-3.5-4.5-3.5z"/><path d="M8.7 13.5h6.6M9.3 13.5L8.5 18M14.7 13.5l.8 4.5"/>`,
};
export const pieceIcon = (name, cls = 'pc') => {
  const body = P[name];
  if (!body) return '';
  return `<svg class="${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}${BASE}</svg>`;
};
export const PIECE_NAMES = Object.keys(P);
