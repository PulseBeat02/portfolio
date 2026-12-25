import assert from "node:assert/strict";
import {describe, it} from "node:test";
import {focusAfterClose, type FocusableElement} from "./restoreFocus.ts";

type FocusCall = { name: string; options: FocusOptions };

function createElement(name: string, calls: FocusCall[], isConnected = true): FocusableElement {
    return {isConnected, focus: (options) => calls.push({name, options})};
}

describe("focusAfterClose", () => {
    it("focuses the chosen section and not the opener, without scrolling", () => {
        const calls: FocusCall[] = [];
        focusAfterClose(createElement("section", calls), createElement("opener", calls));
        assert.deepEqual(calls, [{name: "section", options: {preventScroll: true}}]);
    });

    it("focuses the opener without scrolling when the menu was only dismissed", () => {
        const calls: FocusCall[] = [];
        focusAfterClose(null, createElement("opener", calls));
        assert.deepEqual(calls, [{name: "opener", options: {preventScroll: true}}]);
    });

    it("does not focus an opener that left the page", () => {
        const calls: FocusCall[] = [];
        focusAfterClose(null, createElement("opener", calls, false));
        assert.deepEqual(calls, []);
    });

    it("does nothing without a section or an opener", () => {
        assert.doesNotThrow(() => focusAfterClose(null, null));
    });
});
