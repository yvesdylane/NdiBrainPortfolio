import { escapeHtml, html, raw } from './html.js';

describe('html', () => {
  it('escapes interpolated text', () => {
    expect(html`<p>${'<script>"x" & \'y\''}</p>`.value).toBe('<p>&lt;script&gt;&quot;x&quot; &amp; &#39;y&#39;</p>');
  });

  it('keeps nested html and raw markup', () => {
    const inner = html`<b>${'a<b'}</b>`;
    expect(html`<p>${inner}${raw('<i>ok</i>')}</p>`.value).toBe('<p><b>a&lt;b</b><i>ok</i></p>');
  });

  it('joins arrays and skips empty values', () => {
    const items = ['a', 'b'].map((x) => html`<li>${x}</li>`);
    expect(html`<ul>${items}${null}${undefined}${false}</ul>`.value).toBe('<ul><li>a</li><li>b</li></ul>');
  });

  it('escapes numbers as text', () => {
    expect(escapeHtml(42)).toBe('42');
  });
});
