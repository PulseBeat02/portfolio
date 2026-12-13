"use client";

import {createTheme} from '@mui/material/styles';
import {colors, letterSpacing} from "@/theme/tokens";

const headingColor = {color: colors.textPrimary};
const bodyColor = {color: colors.textBody};

export const muiTheme = createTheme({
    typography: {
        fontFamily: 'var(--font-geist), system-ui, sans-serif',
        body1: {
            ...bodyColor,
            letterSpacing: letterSpacing.body,
            // Avoid short, orphaned last lines in paragraphs.
            textWrap: 'pretty',
        },
        body2: {
            ...bodyColor,
            letterSpacing: letterSpacing.body,
            textWrap: 'pretty',
        },
        // Fluid sizes scale smoothly between breakpoints; tightened tracking on the
        // larger headings reads as deliberate rather than browser-default.
        h1: {
            ...headingColor,
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            lineHeight: 1.04,
            letterSpacing: letterSpacing.headingTight,
            textWrap: 'balance',
        },
        h2: {
            ...headingColor,
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            lineHeight: 1.1,
            letterSpacing: letterSpacing.heading,
            textWrap: 'balance',
        },
        h3: {
            ...headingColor,
            letterSpacing: letterSpacing.heading,
            textWrap: 'balance',
        },
        h4: {...headingColor, letterSpacing: letterSpacing.heading},
        h5: {...headingColor, letterSpacing: letterSpacing.heading},
        h6: {...headingColor, letterSpacing: letterSpacing.heading},
    },
    palette: {
        mode: 'dark',
    },
});
