import assert from "node:assert/strict";
import {afterEach, describe, it} from "node:test";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {experiences} from "@/data/experience";
import {accentAlpha} from "@/theme/tokens";
import {ExperienceSection} from "./ExperienceSection.tsx";

const WHITESPACE_PATTERN = /\s+/g;
const CURRENT_ROLE_BORDER = `2px solid ${accentAlpha(0.55)}`.replace(WHITESPACE_PATTERN, "");

function countCurrentRoleBorders(): number {
    const markup = renderToStaticMarkup(createElement(ExperienceSection)).replace(WHITESPACE_PATTERN, "");
    return markup.split(CURRENT_ROLE_BORDER).length - 1;
}

describe("ExperienceSection", () => {
    const originalFlags = experiences.map((experience) => experience.isCurrent);

    afterEach(() => {
        experiences.forEach((experience, index) => {
            experience.isCurrent = originalFlags[index];
        });
    });

    it("marks only the entries flagged as current with the accent border", () => {
        experiences.forEach((experience, index) => {
            experience.isCurrent = index === 1;
        });
        assert.equal(countCurrentRoleBorders(), 1);
    });

    it("marks no entry as current when none is flagged, even the first one", () => {
        experiences.forEach((experience) => {
            experience.isCurrent = undefined;
        });
        assert.equal(countCurrentRoleBorders(), 0);
    });
});
