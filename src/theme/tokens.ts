const ACCENT_RGB = '74, 222, 128';

export const colors = {
    accent: `rgb(${ACCENT_RGB})`,
    // Softened off-white instead of pure #ffffff: eases contrast against the dark
    // background so headings read calmer rather than glaring.
    textPrimary: '#f4f4f2',
    textSecondary: '#cccccc',
    textBody: '#888999',
    textMuted: '#8a8a8a',
    textSubtle: '#c8c8c8',
    surfaceRaised: '#161616',
    surfaceSocialCard: '#121212',
} as const;

// Negative tracking tightens large display type, a common "designed, not default"
// signal. Larger text gets more negative tracking; body text stays near-neutral.
export const letterSpacing = {
    heading: '-0.03em',
    headingTight: '-0.045em',
    body: '-0.011em',
} as const;

export const accentAlpha = (alpha: number) => `rgba(${ACCENT_RGB}, ${alpha})`;

export const whiteAlpha = (alpha: number) => `rgba(255, 255, 255, ${alpha})`;

export const blackAlpha = (alpha: number) => `rgba(0, 0, 0, ${alpha})`;

export const easings = {
    overshoot: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

export const layout = {
    contentMaxWidthPixels: 600,
    pageMaxWidthPixels: 1200,
    wideBreakpointPixels: 1200,
    twoColumnGridBreakpointPixels: 600,
} as const;
