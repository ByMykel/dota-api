import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.join(path.dirname(__filename), "..");
const API_DIR = path.join(ROOT, "public", "api");
const DOCS_DIR = path.join(ROOT, "public", "docs");

const RAW_BASE = "https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api";
const DOCS_URL = "https://bymykel.github.io/dota-api";
const REPO_URL = "https://github.com/ByMykel/dota-api";
const SAMPLE_LANG = "en";
const CONTRIBUTORS_CACHE = path.join(DOCS_DIR, "contributors.json");

const endpoints = [
    {
        id: "heroes",
        file: "heroes.json",
        title: "Heroes",
        description: "Every hero, with its stats, abilities, talents and lore.",
        notes: [
            "`roles` goes from 0 to 3 in `level`, for all nine roles.",
            "`stats` are the ones of level 1. In each attribute, `gain` is what it gets per level.",
            "`cosmetics` is how many cosmetics the hero has in [Cosmetics](cosmetics.html).",
            "Names, stats and images come from dota2.com, not from the item files.",
        ],
    },
    {
        id: "cosmetics",
        file: "cosmetics.json",
        title: "Cosmetics",
        description: "Everything a hero can wear, piece by piece.",
        notes: [
            "`slot` is the part of the hero it replaces, like Weapon or Shoulder.",
            "`sets` and `treasures` are where the piece comes from.",
        ],
    },
    {
        id: "sets",
        file: "sets.json",
        title: "Sets",
        description: "Pieces that go together, almost always for one hero.",
        notes: [
            "`marketable` and `market_hash_name` are the ones of its bundle: the set `Battleseeker` is `Battleseeker Set` on the market.",
            "They have no `def_index`, their `id` uses the name of the set in the game files.",
        ],
    },
    {
        id: "treasures",
        file: "treasures.json",
        title: "Treasures",
        description: "Treasures and gifts, with what's inside.",
        notes: [
            "Only items of the other lists are in `contains`. Extras like battle pass levels, gem packs or name tags aren't.",
            "`contains` has the normal items, `contains_rare` the bonus drops, with their `chance`.",
            "`autograph` is for copies signed by a player or caster. It has the name and the original treasure, null for the rest.",
            "Items only list the original treasures in `treasures`, not the signed copies.",
        ],
    },
    {
        id: "couriers",
        file: "couriers.json",
        title: "Couriers",
        description: "Couriers that carry the items of the team.",
    },
    {
        id: "wards",
        file: "wards.json",
        title: "Wards",
        description: "Skins for observer and sentry wards.",
    },
    {
        id: "taunts",
        file: "taunts.json",
        title: "Taunts",
        description: "Animations a hero can do.",
    },
    {
        id: "loading-screens",
        file: "loading_screens.json",
        title: "Loading screens",
        description: "Images shown while a match loads.",
        notes: ["The ones of teams aren't here, they don't have an image."],
    },
    {
        id: "hud-skins",
        file: "hud_skins.json",
        title: "HUD skins",
        description: "Skins for the game interface.",
    },
    {
        id: "announcers",
        file: "announcers.json",
        title: "Announcers",
        description: "Voices that narrate the match.",
    },
    {
        id: "music",
        file: "music.json",
        title: "Music",
        description: "Music packs.",
    },
    {
        id: "cursor-packs",
        file: "cursor_packs.json",
        title: "Cursor packs",
        description: "Skins for the mouse cursor.",
    },
    {
        id: "terrains",
        file: "terrains.json",
        title: "Terrains",
        description: "Skins for the whole map.",
    },
    {
        id: "effects",
        file: "effects.json",
        title: "Effects",
        description: "Emblems, versus screens, teleports, kill streaks and weather.",
        notes: ["`item_type` says which one it is."],
    },
    {
        id: "bundles",
        file: "bundles.json",
        title: "Bundles",
        description: "Packs that aren't a set of one hero.",
    },
    {
        id: "all",
        file: "all.json",
        title: "All items",
        description: "Everything from every list in a single object, keyed by `id`.",
        kind: "keyed",
        notes: ["It's the biggest file. Use the smaller lists unless you need to look up any item by `id`."],
    },
];

const FIELD_DESCRIPTIONS = {
    id: "Unique identifier",
    def_index: "Id of the item in the game files",
    name: "Display name",
    description: "In-game description",
    item_type: "Item type, like Sword or Taunt",
    rarity: "Rarity and its hex color",
    image: "Image URL",
    created_at: "Date it was added",
    marketable: "Can be sold on the Steam market",
    market_hash_name: "Steam market name without the quality, null when it isn't marketable",
    original: "Raw values from the game files",
    heroes: "Heroes that can use it, empty when it isn't for a hero",
    treasures: "Treasures it comes in",
    contains: "What's inside",
    contains_rare: "Bonus drops and their chance",
    autograph: "Who signed it, and the original treasure",
    slot: "Part of the hero it goes on",
    styles: "Names of its styles",
    sets: "Sets it's in",
    items: "Pieces of the set",
    summary: "One line about the hero",
    lore: "Story of the hero",
    attribute: "Main attribute",
    attack_type: "Melee or ranged",
    complexity: "How hard it is to play, from 1 to 3",
    roles: "Roles and their level, from 0 to 3",
    stats: "Attributes, health, mana, damage, speed and vision",
    abilities: "Abilities, with their values, image and video",
    talents: "The two options of each talent level",
    cosmetics: "Number of cosmetics it has",
    render: "Transparent render of the hero",
};

const read = (lang, file) => JSON.parse(fs.readFileSync(path.join(API_DIR, lang, file), "utf8"));

const escapeHtml = s =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const inlineMd = s =>
    escapeHtml(s)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

const formatSize = bytes => {
    if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`;
    return `${Math.max(1, Math.round(bytes / 1e3))} KB`;
};

const formatCount = n => n.toLocaleString("en-US");

const typeOf = v => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);

// Walks every item so fields that are null or missing on the first item still get the right type
function collectFields(items) {
    const keys = [];
    const info = {};

    for (const item of items) {
        let previous = null;

        for (const [key, value] of Object.entries(item)) {
            if (!(key in info)) {
                // Keep optional fields next to the field they follow in the item
                keys.splice(previous === null ? 0 : keys.indexOf(previous) + 1, 0, key);
                info[key] = {
                    types: new Set(),
                    elemTypes: new Set(),
                    sub: new Set(),
                    nullable: false,
                    count: 0,
                };
            }

            const f = info[key];
            f.count++;
            if (value === null) f.nullable = true;
            else f.types.add(typeOf(value));

            const nested = Array.isArray(value) ? value : [value];
            for (const v of nested) {
                if (Array.isArray(value) && v !== undefined) f.elemTypes.add(typeOf(v));
                if (v && typeof v === "object" && !Array.isArray(v))
                    Object.keys(v).forEach(k => f.sub.add(k));
            }

            previous = key;
        }
    }

    return keys.map(key => {
        const f = info[key];
        const types = [...f.types];
        const sub = [...f.sub];
        const shape = sub.length ? `{ ${sub.join(", ")} }` : "";

        const parts = (types.length ? types : ["string"]).map(t => {
            if (t === "array") {
                const elem = [...f.elemTypes].filter(e => e !== "null").join("|") || "any";
                return elem === "object" ? "object[]" : `${elem}[]`;
            }
            return t;
        });
        if (f.nullable) parts.push("null");

        return {
            key,
            type: parts.join(" | "),
            baseType: types[0] || "null",
            shape,
            optional: f.count < items.length,
            description: FIELD_DESCRIPTIONS[key] || key.replace(/_/g, " "),
        };
    });
}

// Picks the most filled-in item so the example shows as many fields as possible
function pickSample(items) {
    const score = item =>
        Object.values(item).filter(v => v !== null && v !== false && !(Array.isArray(v) && v.length === 0))
            .length;
    return items.reduce((best, item) => (score(item) > score(best) ? item : best), items[0]);
}

const MORE = Symbol("more");
const MAX_ARRAY = 2;
const MAX_STRING = 160;

// Prints a JS-ish view of the value. `wrap` decides between HTML spans and plain text.
function printValue(value, wrap, indent = 0) {
    const pad = "  ".repeat(indent + 1);
    const end = "  ".repeat(indent);

    if (value === null) return wrap("null", "null");
    if (typeof value === "boolean") return wrap("bool", String(value));
    if (typeof value === "number") return wrap("num", String(value));
    if (typeof value === "string") {
        const s = value.length > MAX_STRING ? value.slice(0, MAX_STRING) + "…" : value;
        return wrap("str", JSON.stringify(s));
    }

    if (Array.isArray(value)) {
        if (value.length === 0) return "[]";
        const shown = value.slice(0, MAX_ARRAY).map(v => pad + printValue(v, wrap, indent + 1) + ",");
        if (value.length > MAX_ARRAY)
            shown.push(pad + wrap("comment", `// ${value.length - MAX_ARRAY} more`));
        return `[\n${shown.join("\n")}\n${end}]`;
    }

    const entries = Object.entries(value);
    if (entries.length === 0 && !value[MORE]) return "{}";
    const lines = entries.map(([k, v]) => {
        const key = /^[a-z_][a-z0-9_]*$/i.test(k) ? k : JSON.stringify(k);
        return `${pad}${wrap("key", key)}: ${printValue(v, wrap, indent + 1)},`;
    });
    if (value[MORE]) lines.push(pad + wrap("comment", `// ${value[MORE]}`));
    return `{\n${lines.join("\n")}\n${end}}`;
}

const htmlWrap = (cls, text) => `<span class="t-${cls}">${escapeHtml(text)}</span>`;
const plainWrap = (_cls, text) => text;

function loadEndpoint(endpoint) {
    const file = path.join(API_DIR, SAMPLE_LANG, endpoint.file);
    if (!fs.existsSync(file)) {
        console.warn(`Warning: ${file} not found, skipping ${endpoint.id}`);
        return null;
    }

    const data = read(SAMPLE_LANG, endpoint.file);
    const size = fs.statSync(file).size;

    const items = Array.isArray(data) ? data : Object.values(data);
    if (items.length === 0) {
        console.warn(`Warning: ${endpoint.id} is empty, skipping`);
        return null;
    }

    const picked = pickSample(items);
    const sample =
        endpoint.kind === "keyed"
            ? { [picked.id]: picked, [MORE]: `${formatCount(items.length - 1)} more ids` }
            : [picked, `__more__`];

    // Keyed objects describe the value type, arrays describe each element
    return {
        ...endpoint,
        size,
        count: items.length,
        sample,
        fields: endpoint.kind === "keyed" ? [] : collectFields(items),
    };
}

// The array sample is [item, "__more__"] so the printer can show a trailing comment
function printSample(ep, wrap) {
    if (Array.isArray(ep.sample)) {
        const item = printValue(ep.sample[0], wrap, 1);
        return `[\n  ${item},\n  ${wrap("comment", `// ${formatCount(ep.count - 1)} more`)}\n]`;
    }
    return printValue(ep.sample, wrap);
}

const urlFor = (file, lang = SAMPLE_LANG) => `${RAW_BASE}/${lang}/${file}`;

const SUMMARY = "Dota 2 heroes and cosmetics in plain JSON, straight from the game files.";

const PURPOSE =
    "Use it for anything that needs Dota 2 item data: inventory viewers, trading sites, Discord bots. Names, rarities, images, sets and treasures, all in one place. No API key, nothing to host.";

const TIPS = [
    "Only things you collect are here. Tools, stickers, tournament tickets and similar items aren't.",
    "The files can be big. Grab the smallest one that has what you need, and leave `all.json` for when you really need it.",
    "Every item has an `id` like `cosmetic-6943` or `set-acid-hydra`. Lists point to each other through it: `cosmetics[].sets[].id` is a `sets[].id`.",
    "Every `id` you find in an item is in one of the lists, and in `all.json`.",
    "`image` is null for the few items without an icon in the game files or on Steam. Most are tournament bundles, you can show the images in `contains` instead.",
    "`marketable` comes from the game files. Items that only come from treasures or bundles that can't be traded can't be traded either.",
    "Use `market_hash_name` to link to the Steam market, it's null when the item isn't marketable. Some items are only there with their quality before the name: `Genuine Entropic Shield`.",
];

const camel = s => s.replace(/_(\w)/g, (_, c) => c.toUpperCase());

const snippets = (file, lang = SAMPLE_LANG) => {
    const url = urlFor(file, lang);
    const name = file.replace(".json", "");
    return [
        { name: "URL", code: url },
        { name: "curl", code: `curl -L ${url} -o ${file}` },
        {
            name: "JavaScript",
            code: `const res = await fetch("${url}");\nconst ${camel(name)} = await res.json();`,
        },
        { name: "Python", code: `import requests\n\n${name} = requests.get("${url}").json()` },
    ];
};

const MD_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" fill="currentColor"/><path d="M5.5 15V9l2.5 3 2.5-3v6M15.5 9v6m-2-2 2 2 2-2" fill="none" stroke="var(--bg)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

let blockId = 0;

function codeBlock({ label, tabs, scroll = false }) {
    const id = `cb${blockId++}`;
    const head =
        tabs.length > 1
            ? `<div class="code-tabs" role="tablist" aria-label="${escapeHtml(label || "Snippets")}">${tabs
                  .map(
                      (t, i) =>
                          `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${escapeHtml(t.name)}</button>`
                  )
                  .join("")}</div>`
            : `<span class="code-label">${escapeHtml(label || tabs[0].name)}</span>`;

    const panels = tabs
        .map(
            (t, i) =>
                `<pre id="${id}-p${i}"${tabs.length > 1 ? ` role="tabpanel" aria-labelledby="${id}-t${i}"` : ""}${i ? " hidden" : ""}><code>${t.html ?? escapeHtml(t.code)}</code></pre>`
        )
        .join("");

    return `<div class="code-block"><div class="code-head">${head}<button type="button" class="copy" aria-label="Copy code"></button></div>${scroll ? `<div class="scroll">${panels}</div>` : panels}</div>`;
}

function fieldsTableHtml(fields) {
    const rows = fields
        .map(
            f =>
                `<tr><td><code>${escapeHtml(f.key)}</code>${f.optional ? '<span class="opt">optional</span>' : ""}</td><td><span class="type">${escapeHtml(f.type)}</span>${f.shape ? `<div class="shape">${escapeHtml(f.shape)}</div>` : ""}</td><td>${escapeHtml(f.description)}</td></tr>`
        )
        .join("\n");

    return `<div class="table-wrap"><table><thead><tr><th scope="col">Field</th><th scope="col">Type</th><th scope="col">Description</th></tr></thead><tbody>\n${rows}\n</tbody></table></div>`;
}

function navHtml(eps, current) {
    const link = (href, label, id) =>
        `<li><a class="nav-link" href="${href}"${id === current ? ' aria-current="page"' : ""}><span>${escapeHtml(label)}</span></a></li>`;

    const overview = [link("index.html", "Quick start", "index")].join("");

    const endpointLinks = eps
        .map(
            ep =>
                `<li><a class="nav-link" href="${ep.id}.html"${ep.id === current ? ' aria-current="page"' : ""}><span>${escapeHtml(ep.title)}</span><span class="nav-count">${formatCount(ep.count)}</span></a></li>`
        )
        .join("");

    return `<div class="nav-group"><p class="nav-title">Overview</p><ul>${overview}</ul></div><div class="nav-group"><p class="nav-title">Endpoints</p><ul>${endpointLinks}</ul></div>`;
}

const tocHtml = headings =>
    headings.map(([id, label]) => `<li><a href="#${id}">${escapeHtml(label)}</a></li>`).join("");

function renderPage(template, { title, description, md, nav, content, toc }) {
    return template
        .replaceAll("{{TITLE}}", escapeHtml(`${title} · Dota 2 API`))
        .replaceAll("{{DESCRIPTION}}", escapeHtml(description))
        .replaceAll("{{MD_URL}}", md)
        .replace("<!-- NAV -->", nav)
        .replace("<!-- CONTENT -->", content)
        .replace("<!-- TOC -->", toc);
}

const IGNORED_CONTRIBUTORS = new Set(["actions-user"]);

async function githubPages(url) {
    const headers = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const items = [];
    for (let page = 1; ; page++) {
        const res = await fetch(`${url}${url.includes("?") ? "&" : "?"}per_page=100&page=${page}`, {
            headers,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
        const batch = await res.json();
        items.push(...batch);
        if (batch.length < 100) return items;
    }
}

// Commit authors plus authors of merged PRs.
// Falls back to the last fetched list so offline runs and rate limits don't wipe it.
async function loadContributors() {
    try {
        const api = "https://api.github.com/repos/ByMykel/dota-api";
        const [commitAuthors, pulls] = await Promise.all([
            githubPages(`${api}/contributors`),
            githubPages(`${api}/pulls?state=closed`),
        ]);

        const byLogin = new Map();
        const add = (user, count, url) => {
            if (user?.type !== "User" || IGNORED_CONTRIBUTORS.has(user.login)) return;
            const entry = byLogin.get(user.login) ?? {
                login: user.login,
                avatar: user.avatar_url,
                url,
                count: 0,
            };
            entry.count += count;
            byLogin.set(user.login, entry);
        };
        // Commits link wins when someone has both
        commitAuthors.forEach(c =>
            add(c, c.contributions, `${REPO_URL}/commits?author=${encodeURIComponent(c.login)}`)
        );
        pulls
            .filter(p => p.merged_at)
            .forEach(p =>
                add(
                    p.user,
                    1,
                    `${REPO_URL}/pulls?q=${encodeURIComponent(`is:pr is:merged author:${p.user.login}`)}`
                )
            );

        const list = [...byLogin.values()]
            .sort((a, b) => b.count - a.count)
            .map(({ login, avatar, url }) => ({ login, avatar, url }));
        fs.writeFileSync(CONTRIBUTORS_CACHE, JSON.stringify(list, null, 4) + "\n", "utf8");
        return list;
    } catch (error) {
        console.warn(`Warning: couldn't fetch contributors (${error.message}), using cache`);
        return fs.existsSync(CONTRIBUTORS_CACHE)
            ? JSON.parse(fs.readFileSync(CONTRIBUTORS_CACHE, "utf8"))
            : [];
    }
}

function contributorsHtml(contributors) {
    if (!contributors.length) return "";
    const avatars = contributors
        .map(c => {
            const login = escapeHtml(c.login);
            const src = `${c.avatar}${c.avatar.includes("?") ? "&" : "?"}s=88`;
            return `<a href="${escapeHtml(c.url ?? `https://github.com/${encodeURIComponent(c.login)}`)}" target="_blank" rel="noopener" title="${login}"><img src="${escapeHtml(src)}" alt="${login}" width="44" height="44" loading="lazy"></a>`;
        })
        .join("");

    // Styles live here instead of template.html so only this page changes
    return `
                <h2 id="contributors">Contributors</h2>
                <p>Thanks to everyone who has helped out.</p>
                <style>
                    .contributor-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .contributor-list img { display: block; width: 44px; height: 44px; border-radius: 50%; background: var(--bg-soft); border: 1px solid var(--border); }
                    .contributor-list a { border-radius: 50%; }
                </style>
                <div class="contributor-list">${avatars}</div>`;
}

const mdFile = ep => `${ep.file}.md`;

const mdLink = href => `<a class="md-link" href="${href}">${MD_ICON}View as Markdown</a>`;

function indexContent(eps, contributors) {
    const byId = Object.fromEntries(eps.map(e => [e.id, e]));
    const stats = [
        ["Items", byId.all?.count],
        ["Heroes", byId.heroes?.count],
        ["Cosmetics", byId.cosmetics?.count],
        ["Sets", byId.sets?.count],
    ]
        .filter(([, n]) => n)
        .map(
            ([label, n]) =>
                `<div class="stat"><span class="stat-num">${formatCount(n)}</span><span class="stat-label">${label}</span></div>`
        )
        .join("");

    return `
                <h1>Quick start</h1>
                <p class="subtitle">${SUMMARY}</p>
                <p>${PURPOSE}</p>
                ${mdLink("index.md")}
                <div class="stats">${stats}</div>

                <h2 id="base-url">Base URL</h2>
                <p>Every endpoint follows this pattern. Fill in a file name. Only English for now.</p>
                ${codeBlock({ label: "Base URL", tabs: [{ name: "Base URL", code: `${RAW_BASE}/en/{file}` }] })}
                <p>For example, all the heroes:</p>
                ${codeBlock({ label: "Snippets", tabs: snippets("heroes.json").slice(1) })}

                
                <h2 id="llms">Working with LLMs</h2>
                <p>Every page has a Markdown version. Give your agent one of these:</p>
                <ul>
                    <li><a href="llms.txt">llms.txt</a>: short index with every endpoint and its size</li>
                    <li><a href="llms-full.txt">llms-full.txt</a>: all schemas and examples in one file</li>
                    <li><code>&lt;file&gt;.json.md</code>: one endpoint, e.g. <a href="heroes.json.md">heroes.json.md</a></li>
                </ul>
                <h3>Good to know</h3>
                <ul>${TIPS.map(t => `<li>${inlineMd(t)}</li>`).join("")}</ul>

                ${contributorsHtml(contributors)}`;
}

function endpointContent(ep, prev, next) {
    const notes = ep.notes?.length ? `<ul>${ep.notes.map(n => `<li>${inlineMd(n)}</li>`).join("")}</ul>` : "";

    let schema;
    if (ep.kind === "keyed") {
        schema = `<p>An object keyed by item <code>id</code>. Each item looks the same as it does in its own list.</p>`;
    } else {
        schema = `<p>An array of objects. Fields marked optional aren't on every item.</p>${fieldsTableHtml(ep.fields)}`;
    }

    const pagerLink = (ep, dir) =>
        ep
            ? `<a href="${ep.id}.html"${dir === "Next" ? ' style="text-align:right"' : ""}><small>${dir}</small>${escapeHtml(ep.title)}</a>`
            : "<span></span>";

    return `
                <h1>${escapeHtml(ep.title)}</h1>
                <p class="subtitle">${inlineMd(ep.description)}</p>
                ${mdLink(mdFile(ep))}

                <h2 id="request">Request</h2>
                <div class="meta"><span>${formatCount(ep.count)} items</span><span${ep.size > 20e6 ? ' class="warn"' : ""}>${formatSize(ep.size)}${ep.size > 20e6 ? ", large download" : ""}</span><a href="${urlFor(ep.file)}" target="_blank" rel="noopener">Open raw file ↗</a></div>
                ${codeBlock({ label: ep.file, tabs: snippets(ep.file) })}
                ${notes}

                <h2 id="schema">Schema</h2>
                ${schema}

                <h2 id="example">Example</h2>
                <p>A real item from the English file, with long arrays and text cut short.</p>
                ${codeBlock({ label: "Response", tabs: [{ name: "Response", code: printSample(ep, plainWrap), html: printSample(ep, htmlWrap) }], scroll: true })}

                <nav class="pager" aria-label="Pagination">${pagerLink(prev, "Previous")}${pagerLink(next, "Next")}</nav>`;
}

function writeHtml(eps, contributors) {
    const template = fs.readFileSync(path.join(DOCS_DIR, "template.html"), "utf8");

    fs.writeFileSync(
        path.join(DOCS_DIR, "index.html"),
        renderPage(template, {
            title: "Quick start",
            description: `${SUMMARY} ${PURPOSE}`,
            md: "index.md",
            nav: navHtml(eps, "index"),
            content: indexContent(eps, contributors),
            toc: tocHtml([
                ["base-url", "Base URL"],
                ["llms", "Working with LLMs"],
                ...(contributors.length ? [["contributors", "Contributors"]] : []),
            ]),
        })
    );

    eps.forEach((ep, i) => {
        fs.writeFileSync(
            path.join(DOCS_DIR, `${ep.id}.html`),
            renderPage(template, {
                title: ep.title,
                description: ep.description.replace(/`/g, ""),
                md: mdFile(ep),
                nav: navHtml(eps, ep.id),
                content: endpointContent(ep, eps[i - 1], eps[i + 1]),
                toc: tocHtml([
                    ["request", "Request"],
                    ["schema", "Schema"],
                    ["example", "Example"],
                ]),
            })
        );
    });
}

function fieldsTableMd(fields) {
    const rows = fields.map(
        f =>
            `| \`${f.key}\`${f.optional ? " (optional)" : ""} | \`${f.type.replace(/\|/g, "\\|")}\`${f.shape ? ` ${f.shape}` : ""} | ${f.description} |`
    );
    return ["| Field | Type | Description |", "| --- | --- | --- |", ...rows].join("\n");
}

function endpointMd(ep, level = 1) {
    const h = "#".repeat(level);
    const out = [
        `${h} ${ep.title}`,
        "",
        ep.description,
        "",
        `- URL: ${urlFor(ep.file)}`,
        `- Size: ${formatSize(ep.size)}, ${formatCount(ep.count)} items`,
        ...(ep.notes || []).map(n => `- ${n}`),
        "",
        `${h}# Schema`,
        "",
    ];

    if (ep.kind === "keyed") {
        out.push("An object keyed by item `id`. Each item looks the same as it does in its own list.");
    } else {
        out.push("Array of objects:", "", fieldsTableMd(ep.fields));
    }

    out.push(
        "",
        `${h}# Example`,
        "",
        "A real item from the English file, with long arrays and text cut short.",
        "",
        "```jsonc",
        printSample(ep, plainWrap),
        "```",
        ""
    );
    return out.join("\n");
}

const introMd = () => `> ${SUMMARY}

${PURPOSE}

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: \`${RAW_BASE}/en/{file}\`, only English for now
- Docs: ${DOCS_URL}/
- Source: ${REPO_URL}`;

const tipsMd = `## Tips\n\n${TIPS.map(t => `- ${t}`).join("\n")}`;

function writeMarkdown(eps) {
    const list = eps
        .map(
            ep =>
                `- [${ep.title}](${DOCS_URL}/${mdFile(ep)}): ${ep.description} \`${ep.file}\`, ${formatSize(ep.size)}`
        )
        .join("\n");

    const llms = `# Dota 2 API

${introMd()}

## Endpoints

${list}

${tipsMd}

## Optional

- [Everything in one file](${DOCS_URL}/llms-full.txt): every schema and example
`;

    const index = `# Dota 2 API

${introMd()}

## Fetch data

\`\`\`js
const res = await fetch("${urlFor("heroes.json")}");
const heroes = await res.json();
\`\`\`

## Endpoints

${list}

${tipsMd}
`;

    const full = `# Dota 2 API

${introMd()}

${tipsMd}

${eps.map(ep => endpointMd(ep, 2)).join("\n")}`;

    fs.writeFileSync(path.join(DOCS_DIR, "llms.txt"), llms, "utf8");
    fs.writeFileSync(path.join(DOCS_DIR, "llms-full.txt"), full, "utf8");
    fs.writeFileSync(path.join(DOCS_DIR, "index.md"), index, "utf8");
    eps.forEach(ep => fs.writeFileSync(path.join(DOCS_DIR, mdFile(ep)), endpointMd(ep), "utf8"));
}

function buildReadmeTable(eps) {
    const rows = eps.map(
        ep =>
            `| [\`${ep.file}\`](${DOCS_URL}/${ep.id}.html) | ${ep.description.split(". ")[0].replace(/\.$/, "")} | ${formatCount(ep.count)} | ${formatSize(ep.size)} |`
    );
    return ["| File | What's inside | Items | Size |", "| --- | --- | ---: | ---: |", ...rows].join("\n");
}

function updateReadme(eps) {
    const file = path.join(ROOT, "README.md");
    const readme = fs.readFileSync(file, "utf8");
    const re = /(<!-- ENDPOINTS:START -->)[\s\S]*?(<!-- ENDPOINTS:END -->)/;
    if (!re.test(readme)) return console.warn("Warning: README has no ENDPOINTS markers, skipping");
    fs.writeFileSync(file, readme.replace(re, `$1\n${buildReadmeTable(eps)}\n$2`), "utf8");
    console.log("✓ README endpoint table");
}

async function generateDocs() {
    console.log("Generating documentation...");

    const eps = [];
    for (const endpoint of endpoints) {
        try {
            const ep = loadEndpoint(endpoint);
            if (ep) {
                eps.push(ep);
                console.log(`✓ ${endpoint.id}`);
            }
        } catch (error) {
            console.error(`Error processing ${endpoint.id}:`, error.message);
        }
    }

    writeHtml(eps, await loadContributors());
    writeMarkdown(eps);
    updateReadme(eps);

    console.log(`\n✓ Docs written to ${DOCS_DIR}`);
}

await generateDocs();
