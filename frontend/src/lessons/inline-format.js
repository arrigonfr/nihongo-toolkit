// @ts-check

import { escapeHTML } from "../html.js";

/**
 * Render the small set of inline emphasis markers used in lesson content.
 * Unmatched markers remain visible rather than consuming surrounding text.
 * @param {string} text
 * @returns {string}
 */
export function renderLessonInline(text) {
  const marker = /\*\*|`|(?<!\*)\*(?!\*)/g;
  let html = "";
  let position = 0;
  for (let match = marker.exec(text); match; match = marker.exec(text)) {
    const delimiter = match[0];
    const start = match.index;
    const contentStart = start + delimiter.length;
    const closing = delimiter === "*" ? /(?<!\*)\*(?!\*)/g : new RegExp(delimiter === "**" ? "\\*\\*" : "`", "g");
    closing.lastIndex = contentStart;
    const end = closing.exec(text);
    if (!end || end.index === contentStart) continue;

    html += escapeHTML(text.slice(position, start));
    const content = renderLessonInline(text.slice(contentStart, end.index));
    if (delimiter === "**") html += `<strong class="koza-inline-strong">${content}</strong>`;
    else if (delimiter === "`") html += `<span class="koza-inline-term">${content}</span>`;
    else html += `<em class="koza-inline-emphasis">${content}</em>`;
    position = end.index + delimiter.length;
    marker.lastIndex = position;
  }
  return html + escapeHTML(text.slice(position));
}

/**
 * Render explicitly authored line-based lists without guessing at prose.
 * @param {string} text
 * @returns {string}
 */
export function renderLessonText(text) {
  const lines = text.split("\n");
  let index = 0;

  /** @param {string} line */
  function listItem(line) {
    const match = /^([ \t]*)(?:•\s+|-\s+|(\d+)[.)]\s+)(.+)$/.exec(line);
    if (!match) return null;
    return {
      indent: match[1].replace(/\t/g, "    ").length,
      number: match[2],
      text: match[3],
    };
  }

  function list() {
    const first = listItem(lines[index]);
    if (!first) return "";
    const tag = first.number ? "ol" : "ul";
    let html = `<${tag} class="koza-text-list">`;
    while (index < lines.length) {
      const item = listItem(lines[index]);
      if (!item || item.indent !== first.indent || Boolean(item.number) !== Boolean(first.number)) break;
      index++;
      html += `<li${item.number ? ` value="${Number(item.number)}"` : ""}>${renderLessonInline(item.text)}`;
      let nested = index < lines.length ? listItem(lines[index]) : null;
      while (nested && nested.indent > first.indent) {
        html += list();
        nested = index < lines.length ? listItem(lines[index]) : null;
      }
      html += "</li>";
    }
    return `${html}</${tag}>`;
  }

  let html = "";
  while (index < lines.length) {
    if (listItem(lines[index])) {
      html += list();
    } else {
      const paragraph = [];
      while (index < lines.length && !listItem(lines[index])) paragraph.push(lines[index++]);
      const content = paragraph.join("\n").trim();
      if (content) html += `<p>${renderLessonInline(content)}</p>`;
    }
  }
  return html;
}
