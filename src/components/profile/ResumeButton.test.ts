import assert from "node:assert/strict";
import {describe, it} from "node:test";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {siteMetadata} from "@/data/site";
import {EXTERNAL_LINK_ATTRIBUTES} from "@/components/ui/ExternalLink";
import {ResumeDialogHeader} from "./ResumeButton.tsx";

const LINK_PATTERN = /<a [^>]*>Open in new tab/;

describe("ResumeDialogHeader", () => {
    const markup = renderToStaticMarkup(createElement(ResumeDialogHeader, {onClose: () => {}}));
    const linkTag = LINK_PATTERN.exec(markup)?.[0] ?? "";

    it("links to the resume file for browsers that cannot show a PDF in a frame", () => {
        assert.match(linkTag, new RegExp(`href="${siteMetadata.resumePath}"`));
    });

    it("opens the file in a new tab without giving it access to the page", () => {
        assert.match(linkTag, new RegExp(`target="${EXTERNAL_LINK_ATTRIBUTES.target}"`));
        assert.match(linkTag, new RegExp(`rel="${EXTERNAL_LINK_ATTRIBUTES.rel}"`));
    });

    it("keeps the close button", () => {
        assert.match(markup, /aria-label="Close resume"/);
    });
});
