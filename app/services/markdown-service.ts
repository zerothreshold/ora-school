// Minimal Markdown -> HTML converter (TypeScript, no deps)
export function mdToHtml(md: string): string {
  // Escape raw HTML to prevent injection
  const escapeHtml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // --- Handle fenced code blocks first (```lang ... ```)
  // We'll stash them and reinsert later to avoid inner replacements.
  type Fence = { placeholder: string; html: string };
  const fences: Fence[] = [];
  let fencedIndex = 0;

  md = md.replace(/```([a-zA-Z0-9+-_.]*)\n([\s\S]*?)```/g, (_m, lang, code) => {
    const placeholder = `__FENCE_${fencedIndex++}__`;
    const cls = lang ? ` class="language-${lang}"` : "";
    fences.push({
      placeholder,
      html: `<pre><code${cls}>${escapeHtml(code)}</code></pre>`,
    });
    return placeholder;
  });

  // --- Normalize line endings
  md = md.replace(/\r\n?/g, "\n");

  // --- Block-level transforms done line-by-line
  const lines = md.split("\n");
  const out: string[] = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      out.push("</ol>");
      inOl = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Headings: # .. ######
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) {
      closeLists();
      const level = h[1].length;
      out.push(`<h${level}>${inline(h[2])}</h${level}>`);
      continue;
    }

    // Blockquote: > text
    const bq = /^>\s?(.*)$/.exec(line);
    if (bq) {
      closeLists();
      // Merge consecutive blockquote lines
      const parts = [bq[1]];
      while (i + 1 < lines.length && /^>\s?/.test(lines[i + 1])) {
        parts.push(lines[++i].replace(/^>\s?/, ""));
      }
      out.push(`<blockquote>${inline(parts.join("\n"))}</blockquote>`);
      continue;
    }

    // Ordered list: 1. item
    if (/^\s*\d+\.\s+/.test(line)) {
      if (!inOl) {
        closeLists();
        out.push("<ol>");
        inOl = true;
      }
      out.push(`<li>${inline(line.replace(/^\s*\d+\.\s+/, ""))}</li>`);
      continue;
    }

    // Unordered list: - item / * item / + item
    if (/^\s*[-*+]\s+/.test(line)) {
      if (!inUl) {
        closeLists();
        out.push("<ul>");
        inUl = true;
      }
      out.push(`<li>${inline(line.replace(/^\s*[-*+]\s+/, ""))}</li>`);
      continue;
    }

    // Blank line => paragraph break
    if (/^\s*$/.test(line)) {
      closeLists();
      out.push(""); // keep as separator; paragraphs handled below
      continue;
    }

    // Paragraph
    closeLists();
    out.push(`<p>${inline(line)}</p>`);
  }
  closeLists();

  // Join paragraphs: collapse consecutive <p> lines separated by blanks properly
  let html = out.join("\n").replace(/(?:\n\s*){2,}/g, "\n"); // clean extra newlines
  // Merge adjacent <p> tags when blank lines got in the way (optional cleanup)
  // Reinsert code fences
  for (const f of fences) {
    html = html.replace(f.placeholder, f.html);
  }

  return html;

  // --- Inline transforms (order matters)
  function inline(text: string): string {
    // Escape first
    let s = escapeHtml(text);

    // Images: ![alt](url "title"?) — title optional and kept minimal here
    s = s.replace(
      /!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)/g,
      (_m, alt, url, title) =>
        `<img src="${url}" alt="${alt}"${
          title ? ` title="${escapeHtml(title)}"` : ""
        }>`
    );

    // Links: [text](url "title"?)
    s = s.replace(
      /\[([^\]]+)\]\((\S+?)(?:\s+"([^"]*)")?\)/g,
      (_m, text2, url, title) =>
        `<a href="${url}"${
          title ? ` title="${escapeHtml(title)}"` : ""
        }>${text2}</a>`
    );

    // Inline code: `code`
    s = s.replace(/`([^`]+)`/g, (_m, code) => `<code>${code}</code>`);

    // Bold: **text** or __text__
    s = s.replace(/(\*\*|__)(.+?)\1/g, "<strong>$2</strong>");

    // Italic: *text* or _text_
    s = s.replace(/(\*|_)([^*_].*?)\1/g, "<em>$2</em>");

    // Line breaks: two spaces at end -> <br>
    s = s.replace(/ {2}\n/g, "<br>\n");

    return s;
  }
}
