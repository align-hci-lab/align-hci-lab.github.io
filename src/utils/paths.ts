const rawBase = import.meta.env.BASE_URL || '/';
export const BASE_PATH = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

export function withBase(path: string): string {
  if (!path) return BASE_PATH || '/';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:')) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}` || '/';
}

export function stripBase(pathname: string): string {
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    const stripped = pathname.slice(BASE_PATH.length);
    return stripped || '/';
  }
  return pathname || '/';
}
