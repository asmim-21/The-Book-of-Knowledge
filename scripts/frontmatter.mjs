// Reads a page's --- header. gray-matter would run a header marked "---js" as code, so only plain YAML is allowed.
import matter from "gray-matter";

const refuse = () => { throw new Error("only plain YAML headers are allowed"); };
const engines = { js: refuse, javascript: refuse };

export const frontmatter = text => matter(text, { engines });
