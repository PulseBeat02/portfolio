export type FocusableElement = {
    isConnected: boolean;
    focus: (options: FocusOptions) => void;
};

const KEEP_SCROLL_POSITION: FocusOptions = {preventScroll: true};

/**
 * Moves focus once the menu has closed: to the chosen section, or else back to the element that opened the menu.
 * Focus never scrolls here, so the scroll to the chosen section is not overridden.
 */
export function focusAfterClose(
    chosenSection: FocusableElement | null,
    opener: FocusableElement | null,
): void {
    const target = chosenSection ?? opener;
    if (!target?.isConnected) return;
    target.focus(KEEP_SCROLL_POSITION);
}
