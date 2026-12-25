import assert from "node:assert/strict";
import {describe, it} from "node:test";
import {dimSiblingsOnHover} from "./styles.ts";

describe("dimSiblingsOnHover", () => {
    const [dimmedSiblingStyle] = Object.values(dimSiblingsOnHover["@media (hover: hover)"]);

    it("dims through filter, which the reveal animation does not touch", () => {
        assert.match(dimmedSiblingStyle.filter, /opacity\(0\.85\)/);
    });

    it("sets no opacity, which the reveal animation overrides", () => {
        assert.equal("opacity" in dimmedSiblingStyle, false);
    });
});
