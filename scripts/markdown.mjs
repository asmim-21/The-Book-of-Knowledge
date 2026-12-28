// Markdown → HTML that is safe to publish whatever the page says:
// raw HTML is shown as text (bar a few harmless tags), and links and images can only use safe addresses.
import { Marked } from "marked";
import { esc } from "./templates.mjs";

const SAFE_TAG = /^<(?:\/?(?:sub|sup)|br ?\/?)>/i; // no attributes, so nothing can hide in them
const ANY_TAG = /^<\/?[a-z][^>]*>/i;
const SAFE_SCHEMES = new Set(["http:", "https:", "mailto:"]);

// The scheme a browser would see ("https:", "javascript:"…), or "" for an address inside the site.
// Browsers ignore control characters and spaces here, so they are dropped first.
export const schemeOf = href => (href.replace(/[\u0000-\u0020\u007f-\u009f]/g, "").match(/^[a-z][a-z0-9+.-]*:/i)?.[0] ?? "").toLowerCase();
export const isExternal = href => schemeOf(href) !== "" || /^\s*[\\/]{2}/.test(href);

// Escaping every "&" means an entity such as "&#58;" can't turn into something else in the browser.
const attr = href => {
  const url = href.replace(/&amp;/g, "&");
  try { return esc(encodeURI(url).replace(/%25/g, "%")); } catch { return ""; } // broken Unicode
};

// resolve(href) turns an address written in the .md file into one that works from the page; warn(text) reports a problem.
export function renderMarkdown(md, { resolve, warn }) {
  const marked = new Marked({
    gfm: true,
    tokenizer: {
      // returning undefined means "not HTML": the text is then escaped like any other
      html: () => undefined,
      tag(src) {
        const safe = src.match(SAFE_TAG)?.[0];
        if (safe) return { type: "html", raw: safe, text: safe, block: false, inLink: false, inRawBlock: false };
        const other = src.match(ANY_TAG)?.[0]; // <https://…> and <me@…> are links, not tags
        if (other && !/^<[^\s>]*[:@]/.test(other)) warn(`raw HTML ${other.slice(0, 40)} is shown as text — use Markdown instead.`);
        return undefined;
      },
    },
    renderer: {
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const scheme = schemeOf(href);
        if (scheme && !SAFE_SCHEMES.has(scheme)) { warn(`link to "${href.slice(0, 40)}" removed — only http, https and mailto links are allowed.`); return text; }
        return `<a href="${attr(href)}"${title ? ` title="${esc(title)}"` : ""}>${text}</a>`;
      },
      image({ href, title, text, tokens }) {
        const alt = esc(tokens ? this.parser.parseInline(tokens, this.parser.textRenderer) : text);
        if (isExternal(href)) { warn(`image "${href.slice(0, 40)}" left out — put the file next to the page instead of linking to another site.`); return alt; }
        return `<img src="${attr(href)}" alt="${alt}"${title ? ` title="${esc(title)}"` : ""}>`;
      },
    },
    walkTokens(token) {
      if ((token.type === "image" || token.type === "link") && token.href) token.href = resolve(token.href);
    },
  });
  return marked.parse(md);
}

// Makes a page title safe to use as link text inside Markdown.
export const escapeMarkdown = s => s.replace(/[\\`*_~<>&[\]]/g, "\\$&");
