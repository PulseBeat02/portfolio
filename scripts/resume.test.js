import assert from "node:assert/strict";
import fs from "node:fs";
import {afterEach, describe, it, mock} from "node:test";
import {fileURLToPath} from "node:url";
import {redactionPatterns} from "./resume.config.js";
import {fetchGitHubStats, isDirectExecution, redactTexSource} from "./resume.js";

const PACKAGE_FILE_URL = new URL("../package.json", import.meta.url);
const RESUME_TEMPLATE_URL = new URL("../tex/resume.tex", import.meta.url);
const THIS_FILE_PATH = fileURLToPath(import.meta.url);
const RESUME_SCRIPT_PATH = fileURLToPath(new URL("./resume.js", import.meta.url));

const REQUIRED_PATTERNS = redactionPatterns.filter(({required}) => required);

function stubGitHubResponse(repository) {
    mock.method(console, "warn", () => {});
    mock.method(globalThis, "fetch", async () => ({ok: true, status: 200, json: async () => repository}));
}

function findRequiredPattern(label) {
    return REQUIRED_PATTERNS.find((redactionPattern) => redactionPattern.label === label).pattern;
}

describe("package scripts", () => {
    const {scripts} = JSON.parse(fs.readFileSync(PACKAGE_FILE_URL, "utf-8"));

    it("do not compile the resume in dev or build", () => {
        assert.ok(!scripts.dev.includes("scripts/resume.js"), scripts.dev);
        assert.ok(!scripts.build.includes("scripts/resume.js"), scripts.build);
    });

    it("compile the resume only through compile-resume", () => {
        assert.ok(scripts["compile-resume"].includes("scripts/resume.js"), scripts["compile-resume"]);
    });
});

describe("fetchGitHubStats", () => {
    afterEach(() => mock.restoreAll());

    it("returns null when the response lacks the counts", async () => {
        stubGitHubResponse({});
        assert.equal(await fetchGitHubStats("owner", "repository"), null);
    });

    it("returns null when a count is not a number", async () => {
        stubGitHubResponse({stargazers_count: "12", forks_count: 3});
        assert.equal(await fetchGitHubStats("owner", "repository"), null);
    });

    it("returns the counts of a valid response", async () => {
        stubGitHubResponse({stargazers_count: 12, forks_count: 3});
        assert.deepEqual(await fetchGitHubStats("owner", "repository"), {stars: 12, forks: 3});
    });
});

describe("redactTexSource", () => {
    const resumeTemplate = fs.readFileSync(RESUME_TEMPLATE_URL, "utf-8");

    it("masks every required value of the real template", () => {
        const redactedSource = redactTexSource(resumeTemplate);
        for (const {label, pattern} of REQUIRED_PATTERNS) {
            assert.equal(redactedSource.search(pattern), -1, `${label} is still in the redacted source`);
        }
    });

    it("requires the name, phone, email, site, LinkedIn and GitHub patterns", () => {
        const labels = REQUIRED_PATTERNS.map(({label}) => label);
        assert.deepEqual(labels, ["name", "phone", "email", "site", "linkedin", "github"]);
    });

    it("throws when a required value changed in the template, without printing the value", () => {
        const phonePattern = findRequiredPattern("phone");
        const changedTemplate = resumeTemplate.replace(phonePattern, "000-000-0000");
        assert.throws(() => redactTexSource(changedTemplate), (error) => {
            assert.match(error.message, /phone/);
            assert.equal(error.message.search(phonePattern), -1);
            return true;
        });
    });

    it("throws with site when only the header site link changes", () => {
        const sitePattern = findRequiredPattern("site");
        const changedTemplate = resumeTemplate.replace(sitePattern, "example.com");
        assert.throws(() => redactTexSource(changedTemplate), /site/);
    });

    it("throws with github when only the header GitHub link changes", () => {
        const githubPattern = findRequiredPattern("github");
        const changedTemplate = resumeTemplate.replace(githubPattern, "github.com/other");
        assert.throws(() => redactTexSource(changedTemplate), /github/);
    });

    it("checks the original source on every call despite the global flag", () => {
        redactTexSource(resumeTemplate);
        assert.doesNotThrow(() => redactTexSource(resumeTemplate));
    });
});

describe("isDirectExecution", () => {
    it("is true for the entry file of the module", () => {
        assert.equal(isDirectExecution(RESUME_SCRIPT_PATH, new URL("./resume.js", import.meta.url).href), true);
    });

    it("is false when another file is the entry", () => {
        assert.equal(isDirectExecution(THIS_FILE_PATH, new URL("./resume.js", import.meta.url).href), false);
    });

    it("is false without an entry file", () => {
        assert.equal(isDirectExecution(undefined, import.meta.url), false);
    });
});
