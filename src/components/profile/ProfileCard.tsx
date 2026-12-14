import {Box, Typography} from "@mui/material";
import {profile} from "@/data/profile";
import {Fade} from "@/components/motion/Fade";
import {ProfilePhoto, WIDE_PHOTO_SIZE_PIXELS} from "@/components/profile/ProfilePhoto";
import {SocialLinks} from "@/components/profile/SocialLinks";

const NARROW_PHOTO_SIZE = 'clamp(80px, calc(100cqi - 275px), min(42cqi, 165px))';
const STACKED_PHOTO_SIZE_PIXELS = 140;
const STACKED_LAYOUT_MAX_CARD_WIDTH_PIXELS = 400;
const TEXT_COLUMN_MAX_WIDTH_PIXELS = 270;

const whenStackedLayout = (styles: object) => ({
    '@media (max-width: 1199.95px)': {[`@container (max-width: ${STACKED_LAYOUT_MAX_CARD_WIDTH_PIXELS}px)`]: styles},
});

function ProfileText() {
    return (
        <Fade>
            <Typography variant="h3" component="h1" sx={{...whenStackedLayout({textAlign: 'center'})}}>{profile.name}</Typography>
            <Typography variant="h4" component="p" sx={{fontSize: "1.25rem", ...whenStackedLayout({textAlign: 'center'})}}>{profile.title}</Typography>
            <SocialLinks stackedStyles={whenStackedLayout({justifyContent: 'center'})}/>
        </Fade>
    );
}

export function ProfileCard() {
    return (
        <Box sx={{maxWidth: {xs: '600px', lg: 'none'}, width: {xs: '100%', lg: '350px'}, containerType: 'inline-size'}}>
            <Box sx={{
                display: 'flex',
                flexDirection: {xs: 'row', lg: 'column-reverse'},
                alignItems: {xs: 'center', lg: 'flex-start'},
                justifyContent: {xs: 'center', lg: 'flex-start'},
                gap: {xs: 'clamp(16px, 5cqi, 32px)', lg: 3},
                transform: {xs: 'translateX(-4%)', lg: 'none'},
                width: {lg: 'fit-content'},
                mx: {lg: 'auto'},
                ...whenStackedLayout({flexDirection: 'column', alignItems: 'center', gap: 2, transform: 'none'}),
            }}>
                <Box sx={{
                    flex: {xs: '0 1 auto', lg: 'none'},
                    order: {xs: 1, lg: 0},
                    minWidth: 0,
                    maxWidth: {xs: TEXT_COLUMN_MAX_WIDTH_PIXELS, lg: WIDE_PHOTO_SIZE_PIXELS + 40},
                    alignSelf: {lg: 'stretch'},
                    ...whenStackedLayout({flex: 'none', width: '100%'}),
                }}>
                    <ProfileText/>
                </Box>
                <ProfilePhoto sizingStyles={{
                    width: {xs: NARROW_PHOTO_SIZE, lg: `${WIDE_PHOTO_SIZE_PIXELS}px`},
                    order: {xs: 0, lg: 1},
                    alignSelf: {lg: 'flex-start'},
                    ...whenStackedLayout({width: `${STACKED_PHOTO_SIZE_PIXELS}px`}),
                }}/>
            </Box>
        </Box>
    );
}
