// One shared set of line icons, reused everywhere instead of each file inventing its own.
// All render at 24x24 viewBox so they drop into the existing .bi sizing rule unchanged.
const svg=(body,viewBox='0 0 24 24')=>`<svg class="bi" viewBox="${viewBox}" aria-hidden="true">${body}</svg>`;

export const Icon={
  // Real WhatsApp glyph (speech bubble + handset), not a generic chat bubble.
  whatsapp:svg('<path d="M12 2a9.9 9.9 0 00-8.6 14.9L2 22l5.3-1.4A9.9 9.9 0 1012 2z" fill="none"/><path d="M8.2 7.7c.2-.5.5-.5.7-.5h.5c.2 0 .4 0 .6.4.2.5.7 1.7.7 1.9.1.1.1.3 0 .4-.1.2-.1.3-.3.5l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6-.1l.6-.7c.2-.3.4-.2.6-.1l1.6.8c.2.1.4.2.4.3.1.2.1.9-.2 1.6-.3.8-1.6 1.4-2.2 1.5-.6.1-1.3.1-4.2-1-3.5-1.4-5.8-5-6-5.2-.2-.3-1.4-1.9-1.4-3.6 0-1.7 1-2.6 1.3-3z" fill="currentColor" stroke="none"/>'),
  instagram:svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>'),
  heart:svg('<path d="M12 20s-8-5-8-11a4 4 0 018-2 4 4 0 018 2c0 6-8 11-8 11z"/>'),
  bag:svg('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>'),
  ruler:svg('<path d="M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2"/>'),
  share:svg('<path d="M12 15V3M8 7l4-4 4 4M5 12v9h14v-9"/>'),
  bell:svg('<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4"/>'),
  // Brand-section strand icons: a loop of yarn, a needle and thread, a sparkle.
  hook:svg('<path d="M12 3a6 6 0 100 12 4 4 0 100-8 2 2 0 100 4"/>'),
  needle:svg('<path d="M4 20L18 6"/><circle cx="19" cy="5" r="1.4"/><path d="M13 11c2 2 2 5-1 7-2 1-4 0-4-2"/>'),
  sparkle:svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>')
};
