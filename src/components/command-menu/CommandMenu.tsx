"use client";

import {Box, InputBase, Modal, Typography} from "@mui/material";
import React, {useCallback, useEffect, useMemo, useReducer, useRef} from "react";
import SearchIcon from '@mui/icons-material/Search';
import {NAVIGABLE_SECTIONS, type SectionDefinition} from "@/data/sections";
import {CLOSED_COMMAND_MENU_STATE, reduceCommandMenu} from "@/components/command-menu/commandMenuState";
import {CommandMenuOption, getCommandMenuOptionId} from "@/components/command-menu/CommandMenuOption";
import {filterSections} from "@/components/command-menu/filterSections";
import {focusAfterClose} from "@/components/command-menu/restoreFocus";
import {useCommandMenuShortcut} from "@/components/command-menu/useCommandMenuShortcut";
import {keyboardKeyStyle} from "@/components/ui/styles";
import {scrollToElementById} from "@/lib/scroll";
import {blackAlpha, colors, whiteAlpha} from "@/theme/tokens";

const SECTION_SCROLL_TOP_OFFSET_PIXELS = 32;
const OPTION_LIST_ID = "command-menu-options";
const BACKDROP_STYLES = {backdropFilter: 'blur(4px)', bgcolor: blackAlpha(0.5)};

export function CommandMenu() {
    const [{isOpen, searchQuery, selectedOptionIndex}, dispatch] = useReducer(reduceCommandMenu, CLOSED_COMMAND_MENU_STATE);
    const optionListRef = useRef<HTMLUListElement>(null);
    const openerRef = useRef<HTMLElement | null>(null);
    const chosenSectionIdRef = useRef<string | undefined>(undefined);

    const matchingSections = useMemo(() => filterSections(NAVIGABLE_SECTIONS, searchQuery), [searchQuery]);
    const selectedSection = matchingSections[selectedOptionIndex];

    // Remembered before the Modal moves focus into the dialog; an already remembered opener is kept while open.
    const rememberOpener = useCallback(() => {
        if (openerRef.current !== null) return;
        const activeElement = document.activeElement;
        openerRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    }, []);
    const openMenu = useCallback(() => {
        rememberOpener();
        dispatch({type: "open"});
    }, [rememberOpener]);
    const toggleMenu = useCallback(() => {
        rememberOpener();
        dispatch({type: "toggle"});
    }, [rememberOpener]);
    const closeMenu = useCallback(() => dispatch({type: "close"}), []);
    useCommandMenuShortcut(toggleMenu, openMenu);

    useEffect(() => {
        optionListRef.current
            ?.querySelector(`[data-option-index="${selectedOptionIndex}"]`)
            ?.scrollIntoView({block: "nearest"});
    }, [selectedOptionIndex]);

    // The Modal no longer holds focus once it has closed, so focus can move on to the section or back to the opener.
    useEffect(() => {
        if (isOpen) return;
        const chosenSectionId = chosenSectionIdRef.current;
        const opener = openerRef.current;
        chosenSectionIdRef.current = undefined;
        openerRef.current = null;

        const chosenSection = chosenSectionId ? document.getElementById(chosenSectionId) : null;
        focusAfterClose(chosenSection, opener);
        if (chosenSectionId) scrollToElementById(chosenSectionId, SECTION_SCROLL_TOP_OFFSET_PIXELS);
    }, [isOpen]);

    const navigateToSection = (section: SectionDefinition | undefined) => {
        if (!section) return;
        chosenSectionIdRef.current = section.id;
        closeMenu();
    };

    const moveSelection = (step: number) => {
        dispatch({type: "move", step, optionCount: matchingSections.length});
    };

    const handleSearchKeyDown = (event: React.KeyboardEvent) => {
        const keyActions: Record<string, () => void> = {
            ArrowDown: () => moveSelection(1),
            ArrowUp: () => moveSelection(-1),
            Enter: () => navigateToSection(selectedSection),
        };
        const keyAction = keyActions[event.key];
        if (!keyAction) return;
        event.preventDefault();
        keyAction();
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({type: "search", searchQuery: event.target.value});
    };

    const hoverOption = (optionIndex: number) => dispatch({type: "select", optionIndex});

    return (
        <Modal open={isOpen} onClose={closeMenu} disableRestoreFocus slotProps={{backdrop: {sx: BACKDROP_STYLES}}}>
            <Box role="dialog" aria-modal="true" aria-label="Command menu" sx={{
                position: 'absolute',
                top: '15%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'min(560px, calc(100% - 32px))',
                bgcolor: colors.surfaceRaised,
                border: `1px solid ${whiteAlpha(0.1)}`,
                borderRadius: 3,
                boxShadow: 24,
                outline: 'none',
                overflow: 'hidden',
            }}>
                <Box sx={{display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 1.5, borderBottom: `1px solid ${whiteAlpha(0.08)}`}}>
                    <SearchIcon aria-hidden sx={{color: colors.textMuted}}/>
                    <InputBase
                        autoFocus
                        fullWidth
                        placeholder="Jump to a section…"
                        value={searchQuery}
                        onChange={handleSearchChange}
                        onKeyDown={handleSearchKeyDown}
                        inputProps={{
                            "aria-label": "Search sections",
                            role: "combobox",
                            "aria-expanded": true,
                            "aria-controls": OPTION_LIST_ID,
                            "aria-activedescendant": selectedSection ? getCommandMenuOptionId(selectedSection) : undefined,
                        }}
                        sx={{color: colors.textPrimary, fontSize: '0.95rem'}}
                    />
                    <Box component="kbd" sx={{...keyboardKeyStyle, fontSize: '0.7rem', color: colors.textMuted}}>esc</Box>
                </Box>
                <Box component="ul" id={OPTION_LIST_ID} role="listbox" ref={optionListRef} sx={{listStyle: 'none', m: 0, p: 1, maxHeight: 360, overflowY: 'auto'}}>
                    {matchingSections.length === 0 && (
                        <Typography component="li" variant="body2" sx={{px: 1.5, py: 2, color: colors.textMuted}}>No results</Typography>
                    )}
                    {matchingSections.map((section, optionIndex) => (
                        <CommandMenuOption
                            key={section.id}
                            section={section}
                            optionIndex={optionIndex}
                            isSelected={optionIndex === selectedOptionIndex}
                            onHover={hoverOption}
                            onChoose={navigateToSection}
                        />
                    ))}
                </Box>
            </Box>
        </Modal>
    );
}
