import assert from "node:assert/strict";
import {describe, it} from "node:test";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {TimelineItem} from "./TimelineItem.tsx";

const ICON_WRAPPER_PATTERN = /<div ([^>]*)><i id="icon">/;

describe("TimelineItem", () => {
    it("leaves the icon wrapper out of a z-index so the card's stretched link covers it", () => {
        const markup = renderToStaticMarkup(createElement(TimelineItem, {
            icon: createElement("i", {id: "icon"}),
            children: "content",
            isLastEntry: false,
        }));
        const iconWrapperAttributes = ICON_WRAPPER_PATTERN.exec(markup)?.[1];
        assert.notEqual(iconWrapperAttributes, undefined, markup);
        assert.doesNotMatch(iconWrapperAttributes ?? "", /z-index/);
    });
});
