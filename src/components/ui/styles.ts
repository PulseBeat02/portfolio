import {accentAlpha, colors, whiteAlpha} from "@/theme/tokens";

export const dimSiblingsOnHover = {
    '@media (hover: hover)': {
        '& > *:hover ~ *, & > *:has(~ *:hover)': {
            filter: 'blur(1px)',
            opacity: 0.85,
        },
    },
} as const;

// The social icons already scale up on hover, so they need only a faint dim on
// their siblings, no blur.
export const dimSocialSiblingsOnHover = {
    '@media (hover: hover)': {
        '& > *:hover ~ *, & > *:has(~ *:hover)': {
            opacity: 0.6,
        },
    },
} as const;

export const metadataTextStyle = {
    color: colors.textMuted,
    fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
    fontSize: '0.8rem',
    fontVariantNumeric: 'tabular-nums',
    whiteSpace: 'nowrap',
} as const;

export const keyboardKeyStyle = {
    fontFamily: 'inherit',
    border: `1px solid ${whiteAlpha(0.15)}`,
    borderRadius: 1,
    px: 0.75,
    py: 0.125,
} as const;

export const accentButtonStyle = {
    color: colors.accent,
    borderColor: accentAlpha(0.3),
    '&:hover': {
        backgroundColor: accentAlpha(0.1),
        borderColor: accentAlpha(0.5),
    },
} as const;

export const visuallyHiddenClassName = "sr-only";
