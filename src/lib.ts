/** Prefix a /public path with the GitHub Pages basePath. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/** Spread onto external links: opens in a new tab safely. */
export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
