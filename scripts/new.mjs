// Scaffold a new page.
//   npm run new -- physics                     a new subject   → content/physics/index.md
//   npm run new -- physics/string-theory       a new idea      → content/physics/string-theory.md
//   npm run new -- philosophy/plato/the-forms  a concept inside an idea
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const C = path.join(ROOT, "content");
const arg = (process.argv[2] || "").replace(/^content\//, "").replace(/\.md$/, "").replace(/\/$/, "");
const parts = arg.split("/").filter(Boolean);
const bad = parts.find(p => !/^[a-z0-9][a-z0-9-]*$/.test(p));
if (!parts.length || parts.length > 3 || bad) {
  console.log(`Usage:
  npm run new -- <subject>                    e.g. npm run new -- geography
  npm run new -- <subject>/<idea>             e.g. npm run new -- physics/string-theory
  npm run new -- <subject>/<idea>/<concept>   e.g. npm run new -- philosophy/plato/the-forms
Names: lowercase letters, numbers and dashes.`);
  process.exit(1);
}
const title = parts.at(-1).split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
const header = (extra = "") => `---
title: ${title}
summary: One sentence that explains this at a glance.
${extra}---

<!--
  Write the page below in plain Markdown.
  ## Section heading     **bold**     *italic*     - bullet list
  Link to another page with [[its-file-name]], or [[its-file-name|custom text]].
  Until you write something here, the page shows "still being written".
-->

## Threads

<!--
  One line per connection to another page (only needs adding on one side):
  - [[other-page]] — How the two ideas are connected.
-->
`;
const write = (file, text) => {
  if (fs.existsSync(file)) { console.error(`Already exists: ${path.relative(ROOT, file)}`); process.exit(1); }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  console.log(`Created ${path.relative(ROOT, file)}`);
};

const [s, i, c] = parts;
if (parts.length === 1) {
  const n = fs.readdirSync(C).filter(d => fs.existsSync(path.join(C, d, "index.md"))).length;
  write(path.join(C, s, "index.md"), header(`color: "#6d7d90"\norder: ${n + 1}\n`));
} else {
  if (!fs.existsSync(path.join(C, s, "index.md"))) { console.error(`No subject "${s}" yet. Create it first: npm run new -- ${s}`); process.exit(1); }
  if (parts.length === 2) {
    if (fs.existsSync(path.join(C, s, i, "index.md"))) { console.error(`Already exists: content/${s}/${i}/index.md`); process.exit(1); }
    write(path.join(C, s, i + ".md"), header());
  } else {
    const flat = path.join(C, s, i + ".md"), folder = path.join(C, s, i, "index.md");
    if (fs.existsSync(flat)) { // promote idea.md → idea/index.md so it can hold concepts
      fs.mkdirSync(path.dirname(folder), { recursive: true });
      fs.renameSync(flat, folder);
      console.log(`Moved content/${s}/${i}.md → content/${s}/${i}/index.md`);
    }
    if (!fs.existsSync(folder)) { console.error(`No idea "${i}" in ${s} yet. Create it first: npm run new -- ${s}/${i}`); process.exit(1); }
    write(path.join(C, s, i, c + ".md"), header());
  }
}
