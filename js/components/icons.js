/* =====================================================================
   ROY — Line icons for the feed UI (drawn for this project, generic
   shapes; no platform logos). Usage: BTF.icon("heart")
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.icon = (function () {
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/>',
    send: '<path d="M22 3 10.5 13.5"/><path d="M22 3 15 21.5l-4.5-8-8.5-4z"/>',
    plus: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 7.5v9M7.5 12h9"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16.5v-5M12 7.8v.2"/>',
    heart: '<path d="M12 20.3 4.4 12.8a4.7 4.7 0 0 1 6.7-6.6l.9.9.9-.9a4.7 4.7 0 0 1 6.7 6.6z"/>',
    comment: '<path d="M20.6 16.6A9 9 0 1 0 16.8 20l4.7 1.5z"/>',
    repost: '<path d="m17 2.5 3 3-3 3"/><path d="M4 11.5v-1a5 5 0 0 1 5-5h11"/><path d="m7 21.5-3-3 3-3"/><path d="M20 12.5v1a5 5 0 0 1-5 5H4"/>',
    bookmark: '<path d="M19 21 12 16l-7 5V3.5h14z"/>',
    back: '<path d="M15 5 8 12l7 7"/>'
  };
  return (name, label) =>
    `<svg class="ico" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false">${P[name] || ""}</svg>`;
})();
