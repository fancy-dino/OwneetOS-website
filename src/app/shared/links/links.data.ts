// SPDX-License-Identifier: GPL-3.0-or-later
// The addresses the site links to, in one place.

/**
 * The site's own address, without the final "/", for the addresses that must be complete (the
 * canonical address, the languages, the sharing picture). Set when the site is built: `define` in
 * angular.json (the GitHub Pages address), replaced by the Pages workflow with the address GitHub
 * gives it (the domain, once set).
 */
declare const SITE_URL: string;
export const SITE_ADDRESS = SITE_URL;

/** OwneetOS's code repository. */
export const REPO_URL = 'https://github.com/fancy-dino/OwneetOS';
/** Where problems are reported (GitHub issues). */
export const ISSUES_URL = `${REPO_URL}/issues`;
/** The full list of the projects in OwneetOS and their licences. */
export const CREDITS_URL = `${REPO_URL}/blob/main/CREDITS.md`;
/** The translators' guide. */
export const TRANSLATING_URL = `${REPO_URL}/blob/main/docs/translating.md`;
/** The project's public signing key (its public half only), a file of this site: the guide's check of the ISO. */
export const PUBLIC_KEY_FILE = 'owneetos.asc';
/**
 * The complete user guide in PDF, one per language: files of this site (`public/user-guide/`), made by
 * `tools/user-guide` in the code repository and copied here at every version of the guide.
 */
export const userGuideFile = (lang: string): string => `user-guide/OwneetOS-User-Guide-${lang}.pdf`;
/** The guide's PDFs' size in MB, rounded, shown on their download button (a test checks it against the files). */
export const USER_GUIDE_MB = 4;
/** GitHub's privacy statement (the site is hosted on GitHub Pages). */
export const GITHUB_PRIVACY_URL = 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement';
