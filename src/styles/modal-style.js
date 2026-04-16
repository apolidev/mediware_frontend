const ANIM_DURATION = 280;

export const modalStyles = `
  @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
  @keyframes fadeOut { from { opacity: 1 } to { opacity: 0 } }
  @keyframes slideUp {
    from { transform: translateY(60px); opacity: 0 }
    to   { transform: translateY(0);    opacity: 1 }
  }
  @keyframes slideDown {
    from { transform: translateY(0);    opacity: 1 }
    to   { transform: translateY(60px); opacity: 0 }
  }
  .backdrop-entering { animation: fadeIn  ${ANIM_DURATION}ms ease forwards; }
  .backdrop-exiting  { animation: fadeOut ${ANIM_DURATION}ms ease forwards; }
  .dialog-entering   { animation: slideUp   300ms cubic-bezier(0.34,1.56,0.64,1) forwards; }
  .dialog-exiting    { animation: slideDown ${ANIM_DURATION}ms ease forwards; }
`;