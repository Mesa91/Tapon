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
export const topLayer = ref((el?: Element) => {
  const e = el as (HTMLElement & { showPopover?: () => void }) | undefined;
  if (!e?.showPopover) return;
  try {
    if (!e.matches(":popover-open")) e.showPopover();
  } catch {
    /* not connected yet, or already open */
  }
});
