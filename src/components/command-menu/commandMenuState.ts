import {wrapIndex} from "@/components/command-menu/filterSections";

export type CommandMenuState = {
    isOpen: boolean;
    searchQuery: string;
    selectedOptionIndex: number;
};

export type CommandMenuAction =
    | { type: "open" }
    | { type: "close" }
    | { type: "toggle" }
    | { type: "search"; searchQuery: string }
    | { type: "select"; optionIndex: number }
    | { type: "move"; step: number; optionCount: number };

export const CLOSED_COMMAND_MENU_STATE: CommandMenuState = {isOpen: false, searchQuery: "", selectedOptionIndex: 0};

export function reduceCommandMenu(state: CommandMenuState, action: CommandMenuAction): CommandMenuState {
    switch (action.type) {
        case "open":
            return state.isOpen ? state : {...CLOSED_COMMAND_MENU_STATE, isOpen: true};
        case "close":
            return CLOSED_COMMAND_MENU_STATE;
        case "toggle":
            return reduceCommandMenu(state, {type: state.isOpen ? "close" : "open"});
        case "search":
            return {...state, searchQuery: action.searchQuery, selectedOptionIndex: 0};
        case "select":
            return {...state, selectedOptionIndex: action.optionIndex};
        case "move":
            return {...state, selectedOptionIndex: wrapIndex(state.selectedOptionIndex + action.step, action.optionCount)};
    }
}
