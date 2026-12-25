import assert from "node:assert/strict";
import {describe, it} from "node:test";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {NAVIGABLE_SECTIONS} from "@/data/sections";
import {Section} from "./Section.tsx";

describe("Section", () => {
    it("can take focus from the command menu without joining the tab order", () => {
        for (const section of NAVIGABLE_SECTIONS) {
            const markup = renderToStaticMarkup(createElement(Section, {section, children: null}));
            assert.match(markup, new RegExp(`<section[^>]*id="${section.id}"[^>]*tabindex="-1"|<section[^>]*tabindex="-1"[^>]*id="${section.id}"`));
        }
    });
});
