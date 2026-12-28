import { DIRECTIONS } from './config.js';

const keyDirections = new Map([
  ['arrowup', 0], ['w', 0], ['arrowright', 1], ['d', 1],
  ['arrowdown', 2], ['s', 2], ['arrowleft', 3], ['a', 3],
]);

export function bindHudTips(app) {
  let press = null;
  let suppressClick = null;

  function endPress() {
    if (!press) return;
    clearTimeout(press.timer);
    press.entry.classList.remove('inspecting');
    press = null;
  }

  app.addEventListener('pointerover', event => {
    if (event.pointerType === 'mouse') event.target.closest('.hud-entry')?.classList.add('inspecting');
  });
  app.addEventListener('pointerout', event => {
    const entry = event.target.closest('.hud-entry');
    if (event.pointerType === 'mouse' && entry && !entry.contains(event.relatedTarget)) {
      entry.classList.remove('inspecting');
    }
  });
  app.addEventListener('contextmenu', event => {
    if (event.target.closest('.hud-entry')) event.preventDefault();
  });
  app.addEventListener('wheel', event => {
    if (event.ctrlKey || event.shiftKey || event.deltaX || !event.deltaY) return;
    const row = event.target.closest('.upgrade-chips');
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const previous = row.scrollLeft;
    row.scrollLeft += event.deltaMode === 0 ? event.deltaY : Math.sign(event.deltaY) * 44;
    if (row.scrollLeft !== previous) event.preventDefault();
  }, { passive: false });
  app.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    endPress();
    suppressClick = null;
    const entry = event.target.closest('.hud-entry');
    if (!entry || event.pointerType === 'mouse' || event.button !== 0) return;
    event.target.setPointerCapture(event.pointerId);
    const timer = setTimeout(() => {
      entry.classList.add('inspecting');
      suppressClick = entry;
    }, 450);
    press = { entry, timer, id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  app.addEventListener('pointermove', event => {
    if (press?.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 12) {
      suppressClick = press.entry;
      endPress();
    }
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    app.addEventListener(type, event => {
      if (press?.id === event.pointerId) endPress();
    });
  }
  window.addEventListener('blur', endPress);
  // Touch browsers can synthesize a click after pointerup, even after a hold.
  app.addEventListener('click', event => {
    if (event.detail && suppressClick?.contains(event.target)) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
}

export function bindMovement({ enabled, move, pause }) {
  let start = null;
  const held = new Set();

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
        event.target.closest('input, select, textarea, [contenteditable]')) return;
    const key = event.key.toLowerCase();
    if (!keyDirections.has(key) && key !== 'escape' && key !== 'p') return;
    const repeated = event.repeat || held.has(key);
    held.add(key);
    if (keyDirections.has(key) && document.querySelector('#swipe-board') && !document.querySelector('dialog[open]')) {
      event.preventDefault();
    }
    if (!enabled()) return;

    event.preventDefault();
    if (repeated) return;
    if (key === 'escape' || key === 'p') {
      pause();
      return;
    }
    move(DIRECTIONS[keyDirections.get(key)]);
  });
  document.addEventListener('keyup', event => held.delete(event.key.toLowerCase()));

  document.addEventListener('pointerdown', event => {
    const board = event.target.closest('#swipe-board');
    if (!board || !enabled() || !event.isPrimary || event.button !== 0 || start) return;
    start = { x: event.clientX, y: event.clientY, id: event.pointerId, board };
    board.setPointerCapture(event.pointerId);
  });

  document.addEventListener('pointerup', event => {
    if (start?.id !== event.pointerId) return;
    const { x, y, board } = start;
    start = null;
    if (!enabled() || !board.isConnected) return;

    const dx = event.clientX - x;
    const dy = event.clientY - y;
    const threshold = Math.min(28, Math.max(14, board.clientWidth * 0.05));
    if (Math.max(Math.abs(dx), Math.abs(dy)) < threshold) return;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    if (Math.abs(dx) === Math.abs(dy)) return;
    const direction = horizontal ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0);
    move(DIRECTIONS[direction]);
  });

  const reset = event => {
    if (start?.id === event.pointerId) start = null;
  };
  document.addEventListener('pointercancel', reset);
  document.addEventListener('lostpointercapture', reset);
  window.addEventListener('blur', () => {
    start = null;
    held.clear();
  });
}
