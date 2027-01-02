import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import { assetPath } from './paths';

/**
 * Small authoring extensions, applied to the already-sanitized HTML (they only add fixed tags):
 *
 *   > [!think] A question for the reader?
 *   >
 *   > The answer, hidden until the reader opens it.
 *
 *   > [!tip] A highlighted tip.        > [!warning] A highlighted warning.
 *
 *   ![Alt text](/assets/images/blog/x.svg)
 *   *A caption directly under an image becomes its figcaption.*
 */
function enhance(markup: string) {
  return markup
    .replace(/<blockquote>\s*<p>\[!think\]\s*([\s\S]*?)<\/p>([\s\S]*?)<\/blockquote>/g, (_m, question: string, answer: string) =>
      `<details class="think"><summary><span class="think-label">Pause and think</span><span class="think-q">${question.trim()}</span><span class="think-cta" aria-hidden="true"></span></summary><div class="think-body">${answer.trim()}</div></details>`)
    .replace(/<blockquote>\s*<p>\[!(tip|warning)\]\s*([\s\S]*?)<\/blockquote>/g, (_m, kind: string, rest: string) =>
      `<aside class="callout callout-${kind}"><p><span class="callout-label">${kind === 'tip' ? 'Field tip' : 'Watch out'}</span>${rest.trim()}</aside>`)
    .replace(/<p>(<img [^>]+>)<\/p>\s*<p><em>([\s\S]*?)<\/em><\/p>/g, (_m, image: string, caption: string) =>
      `<figure class="prose-figure">${image}<figcaption>${caption}</figcaption></figure>`);
}

export async function renderPost(slug: string) {
  const safe = slug.replace(/[^a-z0-9-]/g, '');
  const source = fs.readFileSync(path.join(process.cwd(), 'content/posts', `${safe}.md`), 'utf8');
  const result = await remark().use(gfm).use(html, { sanitize: true }).process(source);
  return enhance(String(result)).replace(
    /(src|href)="(\/(?:assets|gallery|profile|writing|contact|projects|about)(?:\/[^"\s]*)?)"/g,
    (_match, attribute, url) => `${attribute}="${assetPath(url)}"`,
  );
}
