import assert from "node:assert/strict";
import {describe, it} from "node:test";
import {
    CLOSED_COMMAND_MENU_STATE,
    type CommandMenuAction,
    type CommandMenuState,
    reduceCommandMenu,
} from "./commandMenuState.ts";

const OPTION_COUNT = 4;

function applyActions(actions: CommandMenuAction[]): CommandMenuState {
    return actions.reduce(reduceCommandMenu, CLOSED_COMMAND_MENU_STATE);
}

const searchedAndSelected: CommandMenuAction[] = [
    {type: "open"},
    {type: "search", searchQuery: "exp"},
    {type: "select", optionIndex: 2},
];

describe("reduceCommandMenu", () => {
    it("resets the query and the selection when the menu is toggled closed", () => {
        const state = applyActions([...searchedAndSelected, {type: "toggle"}]);
        assert.deepEqual(state, CLOSED_COMMAND_MENU_STATE);
    });

    it("shows an empty query and the first option after closing with the toggle and reopening", () => {
        const state = applyActions([...searchedAndSelected, {type: "toggle"}, {type: "toggle"}]);
        assert.deepEqual(state, {isOpen: true, searchQuery: "", selectedOptionIndex: 0});
    });

    it("resets the query and the selection when the menu is closed", () => {
        const state = applyActions([...searchedAndSelected, {type: "close"}]);
        assert.deepEqual(state, CLOSED_COMMAND_MENU_STATE);
    });

    it("keeps the query and the selection when opened while already open", () => {
        const state = applyActions([...searchedAndSelected, {type: "open"}]);
        assert.deepEqual(state, {isOpen: true, searchQuery: "exp", selectedOptionIndex: 2});
    });

    it("selects the first option when the query changes", () => {
        const state = applyActions([...searchedAndSelected, {type: "search", searchQuery: "e"}]);
        assert.equal(state.selectedOptionIndex, 0);
    });

    it("wraps the selection around both ends", () => {
        const wrappedBackwards = applyActions([{type: "open"}, {type: "move", step: -1, optionCount: OPTION_COUNT}]);
        assert.equal(wrappedBackwards.selectedOptionIndex, OPTION_COUNT - 1);

        const wrappedForwards = reduceCommandMenu(wrappedBackwards, {type: "move", step: 1, optionCount: OPTION_COUNT});
        assert.equal(wrappedForwards.selectedOptionIndex, 0);
    });
});
