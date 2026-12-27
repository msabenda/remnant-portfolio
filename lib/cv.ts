import fs from 'node:fs';
import path from 'node:path';
import { assetPath } from './paths';

/** Link to the CV, or null until public/cv.pdf exists, so no page links to a missing file. */
export function cvHref() {
  return fs.existsSync(path.join(process.cwd(), 'public', 'cv.pdf')) ? assetPath('/cv.pdf') : null;
}
