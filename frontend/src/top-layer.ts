import { ref } from "lit/directives/ref.js";

/**
 * Puts an element in the browser's top layer (as a manual popover).
 *
 * The card often lives inside a Bubble Card pop-up: that container is
 * transformed, so `position: fixed` is relative to it rather than to the
 * screen, and its sticky header ("Cantina") is painted over our windows.
 * The top layer escapes both. Browsers without popovers keep the old
 * behaviour.
 */
type Pop = HTMLElement & { showPopover?: () => void };

function show(e: Pop, tries = 0): void {
  // Lit hands us the element before inserting it into the page: wait for it.
  if (!e.isConnected) {
    if (tries < 5) requestAnimationFrame(() => show(e, tries + 1));
    return;
  }
  try {
    if (!e.matches(":popover-open")) e.showPopover!();
  } catch {
    /* already open, or popovers unsupported */
  }
}

export const topLayer = ref((el?: Element) => {
  const e = el as Pop | undefined;
  if (e?.showPopover) queueMicrotask(() => show(e));
});
