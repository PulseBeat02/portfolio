import {Box, Stack, Typography} from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import SchoolIcon from '@mui/icons-material/School';
import YouTubeIcon from '@mui/icons-material/YouTube';
import React from "react";
import {FaAws} from "react-icons/fa";
import {SiVlcmediaplayer} from "react-icons/si";
import {colors} from "@/theme/tokens";
import {SECTIONS} from "@/data/sections";
import {YOUTUBE_CHANNEL_URL} from "@/data/videos";
import {Section} from "@/components/layout/Section";
import {Fade} from "@/components/motion/Fade";
import {CommandMenuHint} from "@/components/command-menu/CommandMenuHint";
import {ResumeLink} from "@/components/profile/ResumeLink";
import {ExternalLink} from "@/components/ui/ExternalLink";

function InlineIcon({children}: { children: React.ReactNode }) {
    return (
        <Box component="span" aria-hidden sx={{
            display: 'inline-flex',
            alignItems: 'center',
            verticalAlign: '-0.15em',
            ml: '0.3em',
            fontSize: '1em',
        }}>
            {children}
        </Box>
    );
}

export function AboutSection() {
    return (
        <Section section={SECTIONS.about}>
            <Fade>
                <Stack spacing={2}>
                    <Typography variant="body1">
                        I&apos;m a junior undergraduate studying Computer Science at{" "}
                        <ExternalLink href="https://www.ucla.edu/">UCLA</ExternalLink><InlineIcon><SchoolIcon sx={{fontSize: '1em', color: '#2774ae'}}/></InlineIcon>, passionate
                        about systems software. I&apos;ve worked on some cool things, including{" "}
                        <ExternalLink href="https://aws.amazon.com/">AWS</ExternalLink><InlineIcon><FaAws style={{fontSize: '1em', color: '#ff9900'}}/></InlineIcon>,{" "}
                        <ExternalLink href="https://www.youtube.com/">YouTube</ExternalLink><InlineIcon><YouTubeIcon sx={{fontSize: '1.1em', color: '#ff0000'}}/></InlineIcon>,{" "}
                        <ExternalLink href="https://www.videolan.org/">VLC</ExternalLink><InlineIcon><SiVlcmediaplayer style={{fontSize: '1em', color: '#ff8800'}}/></InlineIcon>,
                        and some of my own open-source projects like{" "}
                        <ExternalLink href="https://github.com/PulseBeat02/yt-media-storage/">yt-media-storage</ExternalLink><InlineIcon><GitHubIcon sx={{fontSize: '1em', color: colors.textSubtle}}/></InlineIcon>{" "}
                        and <ExternalLink href="https://github.com/PulseBeat02/mcav/">mcav</ExternalLink><InlineIcon><GitHubIcon sx={{fontSize: '1em', color: colors.textSubtle}}/></InlineIcon>.
                    </Typography>
                    <Typography variant="body1">
                        In my spare time, I practice clarinet in my university orchestra and wind ensemble, and upload
                        videos on my <ExternalLink href={YOUTUBE_CHANNEL_URL}>YouTube channel</ExternalLink><InlineIcon><YouTubeIcon sx={{fontSize: '1.1em', color: '#ff0000'}}/></InlineIcon>, where I
                        discuss some of my fun projects in further depth.
                    </Typography>
                    <Typography variant="body1">
                        You can view <ResumeLink>my resume here</ResumeLink>.
                    </Typography>
                </Stack>
                <CommandMenuHint/>
            </Fade>
        </Section>
    );
}
