// Links inside the site, prefixed with the base path (/lockra). Use for every internal href/src.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const url = (path: string) => `${base}${path.startsWith("/") ? path : `/${path}`}`;
