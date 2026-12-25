"use client";

import {Box, Button, IconButton, Modal} from "@mui/material";
import {useState} from "react";
import CloseIcon from '@mui/icons-material/Close';
import DescriptionIcon from '@mui/icons-material/Description';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import {profile} from "@/data/profile";
import {siteMetadata} from "@/data/site";
import {EXTERNAL_LINK_ATTRIBUTES} from "@/components/ui/ExternalLink";
import {accentButtonStyle} from "@/components/ui/styles";
import {analyticsEventNames, buildAnalyticsEventAttributes} from "@/lib/analytics";
import {accentAlpha, colors} from "@/theme/tokens";

const RESUME_TITLE = `${profile.name}'s Resume`;

export function ResumeDialogHeader({onClose}: { onClose: () => void }) {
    return (
        <Box sx={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5}}>
            <Button
                size="small"
                href={siteMetadata.resumePath}
                {...EXTERNAL_LINK_ATTRIBUTES}
                endIcon={<OpenInNewIcon/>}
                sx={{whiteSpace: 'nowrap', ...accentButtonStyle}}
            >
                Open in new tab
            </Button>
            <IconButton aria-label="Close resume" size="small" onClick={onClose}>
                <CloseIcon/>
            </IconButton>
        </Box>
    );
}

function ResumeDialog({isOpen, onClose}: { isOpen: boolean; onClose: () => void }) {
    return (
        <Modal open={isOpen} onClose={onClose}>
            <Box role="dialog" aria-modal="true" aria-label={RESUME_TITLE} sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: {xs: '90%', sm: '80%', md: '70%'},
                height: '80%',
                bgcolor: 'background.paper',
                border: `2px solid ${accentAlpha(0.3)}`,
                boxShadow: 24,
                p: 1,
                borderRadius: 2,
                outline: 'none',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
            }}>
                <ResumeDialogHeader onClose={onClose}/>
                <iframe
                    src={siteMetadata.resumePath}
                    title={RESUME_TITLE}
                    style={{width: '100%', flex: 1, border: 'none'}}
                />
            </Box>
        </Modal>
    );
}

export function ResumeLink({children}: { children: React.ReactNode }) {
    const [isResumeOpen, setIsResumeOpen] = useState(false);
    return (
        <>
            <Box
                component="button"
                type="button"
                onClick={() => setIsResumeOpen(true)}
                {...buildAnalyticsEventAttributes(analyticsEventNames.resumeOpened, {url: siteMetadata.resumePath})}
                sx={{
                    font: 'inherit',
                    p: 0,
                    border: 0,
                    background: 'none',
                    cursor: 'pointer',
                    color: colors.accent,
                    fontWeight: 600,
                    textDecoration: 'underline',
                    textDecorationColor: accentAlpha(0.4),
                    textUnderlineOffset: '0.2em',
                    verticalAlign: 'baseline',
                    transition: 'text-decoration-color 0.2s ease',
                    '&:hover, &:focus-visible': {
                        textDecorationColor: colors.accent,
                        outline: 'none',
                    },
                }}
            >
                {children}
                <DescriptionIcon aria-hidden sx={{fontSize: '0.95em', ml: '0.3em', verticalAlign: '-0.15em'}}/>
            </Box>
            <ResumeDialog isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)}/>
        </>
    );
}
