/**
 * A tiny, dependency-free HTML builder for the server-rendered pages.
 *
 * `html` is a tagged template: every interpolated value is escaped unless it is
 * already `SafeHtml` (the result of another `html` call or of `raw`). Arrays are
 * joined, and `null`, `undefined` and `false` render nothing, so conditionals and
 * lists read naturally:
 *
 *   html`<ul>${items.map((i) => html`<li>${i.name}</li>`)}</ul>`
 */
export class SafeHtml {
  constructor(readonly value: string) {}

  toString(): string {
    return this.value;
  }
}

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: unknown): string {
  return String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

function render(value: unknown): string {
  if (value === null || value === undefined || value === false) return '';
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(render).join('');
  return escapeHtml(value);
}

export function html(strings: TemplateStringsArray, ...values: unknown[]): SafeHtml {
  let out = strings[0];
  for (let i = 0; i < values.length; i++) {
    out += render(values[i]) + strings[i + 1];
  }
  return new SafeHtml(out);
}

/** Marks trusted markup (our own SVG icons, for example) as safe. */
export function raw(markup: string): SafeHtml {
  return new SafeHtml(markup);
}
