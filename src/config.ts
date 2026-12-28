/** Public source repository, used for "report on GitHub" links. Leave empty to hide them. */
export const repository = 'https://github.com/valentinorusconi/hoi'

/** A public contact address for reports and questions, used where there is no server. Empty hides it. */
export const contact = 'vfrusconi@gmail.com'

/** The website with help and the privacy pages of the store apps (`docs/`, GitHub Pages with a custom domain;
 * the old address valentinorusconi.github.io/hoi/ redirects there). Empty hides the link. */
export const site = 'https://hoi.valentinorusconi.com/'

/** Files in public/ are served from /app/ on the public site and / in standalone builds. */
export const asset = (file: string) => import.meta.env.BASE_URL + file
