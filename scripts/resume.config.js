import {fileURLToPath} from "url";
import path from "path";

const scriptsDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRootDirectory = path.join(scriptsDirectory, "..");

export const paths = {
    texTemplateDirectory: path.join(projectRootDirectory, "tex"),
    pdfOutputDirectory: path.join(projectRootDirectory, "public", "documents"),
    statsCacheFile: path.join(scriptsDirectory, "resume-cache.json"),
};

export const documents = [
    {texTemplateFileName: "resume.tex", pdfFileName: "resume.pdf", redactedPdfFileName: "redacted.pdf"},
    {texTemplateFileName: "netflix.tex", pdfFileName: "netflix.pdf"},
];

export const github = {
    owner: "PulseBeat02",
    ytStorageRepo: "yt-media-storage",
    mcavRepo: "mcav",
    apiUrl: "https://api.github.com/repos",
};

export const youtube = {
    videoId: "l03Os5uwWmk",
    apiUrl: "https://www.googleapis.com/youtube/v3/videos",
    impressionsMultiplier: 12,
};

export const latex = {
    compileUrl: "https://latex.ytotech.com/builds/sync",
    compiler: "pdflatex",
    maxAttempts: 4,
    retryDelayMs: 3000,
    timeoutMs: 120_000,
};

export const fetchTimeoutMs = 30_000;

// How stats on the resume are rounded, e.g. for 907 stars and 3,360,144 impressions:
// "up" (910, 3.4M), "nearest" (910, 3.4M; 113 forks -> "110+") or "down" (900+, 3.3M).
export const rounding = "down";

export const staticPlaceholders = {
    GRAD_YEAR: "2028",
};

export const requiredPlaceholders = [
    "YT_STORAGE_STARS", "YT_STORAGE_FORKS",
    "MCAV_STARS", "MCAV_FORKS",
    "YT_VIEWERS", "YT_IMPRESSIONS",
];

export const redactionPatterns = [
    {label: "name", pattern: /Brandon Li/g, required: true},
    {label: "phone", pattern: /978-245-5532/g, required: true},
    {label: "email", pattern: /jobs@brandonli\.me/g, required: true},
    {pattern: /https:\/\/brandonli\.me/g},
    {label: "site", pattern: /(?<=\{)brandonli\.me(?=\})/g, required: true},
    {pattern: /brandonli\.me/g},
    {pattern: /https:\/\/linkedin\.com\/in\/brandonli28/g},
    {label: "linkedin", pattern: /linkedin\.com\/in\/brandonli28/g, required: true},
    {pattern: /https:\/\/github\.com\/PulseBeat02\/yt-media-storage/g},
    {pattern: /https:\/\/github\.com\/PulseBeat02\/mcav/g},
    {pattern: /https:\/\/github\.com\/PulseBeat02\/video-player/g},
    {pattern: /https:\/\/github\.com\/PulseBeat02/g},
    {label: "github", pattern: /(?<=\{)github\.com\/PulseBeat02(?=\})/g, required: true},
    {pattern: /github\.com\/PulseBeat02/g},
    {pattern: /https:\/\/www\.youtube\.com\/watch\?v=l03Os5uwWmk/g},
    {pattern: /VideoLAN/g},
    {pattern: /yt-media-storage/g},
    {pattern: /\{mcav\}/g},
    {pattern: /\bVLC\b/g},
];

export const redactionMaxLength = 12;
