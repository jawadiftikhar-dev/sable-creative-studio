const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string) {
  if (/^(https?:|mailto:|tel:|data:|#)/.test(path)) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
