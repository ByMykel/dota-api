import { fileURLToPath } from "node:url";
import { ENDPOINTS, FIELDS, PURPOSE, SUMMARY, TIPS } from "./content.js";

const RAW_URL = "https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en";

export default {
    group: "Dota 2",
    name: "API",
    title: "Dota 2 API",
    url: "https://bymykel.com/dota-api/",
    repo: "https://github.com/ByMykel/dota-api",
    assets: ["favicon.svg"],
    nav: [
        { title: "Overview", pages: ["index"] },
        { title: "Endpoints", pages: "json" },
    ],
    contributors: "contributors.json",
    vars: {
        summary: SUMMARY,
        purpose: PURPOSE,
        raw: RAW_URL,
        tips: TIPS.map(tip => `- ${tip}`).join("\n"),
    },
    json: {
        dir: fileURLToPath(new URL("../public/api/en", import.meta.url)),
        url: RAW_URL,
        endpoints: ENDPOINTS,
        fields: FIELDS,
        tips: TIPS,
        keyedNote: "An object keyed by item `id`. Each item looks the same as it does in its own list.",
        exampleNote: "A real item from the English file, with long arrays and text cut short.",
        intro: `> ${SUMMARY}

${PURPOSE}

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: \`${RAW_URL}/{file}\`, only English for now
- Docs: https://bymykel.com/dota-api/
- Source: https://github.com/ByMykel/dota-api`,
    },
    sites: [
        { group: "Dota 2", name: "API", url: "https://bymykel.com/dota-api/" },
        { group: "Dota 2", name: "File Tracker", url: "https://bymykel.com/dota-file-tracker/" },
        { group: "Dota 2", name: "Image Tracker", url: "https://bymykel.com/dota-image-tracker/" },
        { name: "Browse items", url: "https://bymykel.com/dota-items/", external: true },
    ],
    links: [{ label: "Privacy", url: "https://bymykel.com/privacy/", icon: "privacy-policy", sameTab: true }],
    footer: 'Not affiliated with Valve. Dota 2 is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners. Source on <a href="https://github.com/ByMykel/dota-api">GitHub</a>.',
};
