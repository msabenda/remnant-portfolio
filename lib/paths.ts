// Set in next.config.ts from the GitHub repository name.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function assetPath(path: string) {
  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}
