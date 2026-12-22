// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { features } from './src/config.ts';

// Recruitment pages live in src/recruitment and are published only when the flag is on.
const recruitmentPages = [
  ['/recruitment', 'index.astro'],
  ['/recruitment/about', 'about.astro'],
  ['/recruitment/employers', 'employers.astro'],
  ['/recruitment/candidates', 'candidates.astro'],
  ['/recruitment/salary-benchmark', 'salary-benchmark.astro'],
  ['/recruitment/roles', 'roles/index.astro'],
  ['/recruitment/roles/[slug]', 'roles/[slug].astro'],
];
const recruitmentArm = {
  name: 'recruitment-arm',
  hooks: {
    /** @param {{ injectRoute: (route: { pattern: string; entrypoint: string }) => void }} hook */
    'astro:config:setup': ({ injectRoute }) => {
      if (!features.recruitment) return;
      for (const [pattern, file] of recruitmentPages) {
        injectRoute({ pattern, entrypoint: `./src/recruitment/${file}` });
      }
    },
  },
};

// Old addresses keep working.
const roleSlugs = ['soc-analyst-lead', 'ai-red-teamer', 'llm-security-engineer', 'cloud-security-engineer', 'appsec-engineer', 'grc-lead'];
const guideSlugs = ['ai-security-salary-guide-2026', 'how-to-build-an-ai-red-team', 'how-to-hire-your-first-ciso'];
const off = !features.recruitment;
const redirects = {
  '/employers': off ? '/' : '/recruitment/employers/',
  '/candidates': off ? '/' : '/recruitment/candidates/',
  '/salary-benchmark': off ? '/contact/' : '/recruitment/salary-benchmark/',
  '/roles': off ? '/' : '/recruitment/roles/',
  ...Object.fromEntries(roleSlugs.map((s) => [`/roles/${s}`, off ? '/' : `/recruitment/roles/${s}/`])),
  ...(off ? Object.fromEntries(guideSlugs.map((s) => [`/insights/${s}`, '/insights/'])) : {}),
};

/**
 * Deploy configuration.
 *
 * Served at https://www.fortiumgroup.co via GitHub Pages with a custom
 * domain set in the repo's Settings → Pages. Because deploys run through
 * the GitHub Actions workflow (upload-pages-artifact + deploy-pages),
 * a public/CNAME file is not needed — GitHub stores the custom domain
 * directly in Pages settings. Do not add one here.
 */
export default defineConfig({
  site: 'https://www.fortiumgroup.co',
  trailingSlash: 'always',
  redirects,
  integrations: [recruitmentArm, sitemap({ filter: (page) => !page.includes('/404') })],
  build: { inlineStylesheets: 'auto' },
  // Keep fonts as files: inlined subsets bloat the render-blocking CSS, and as files
  // the browser fetches only the ones a page needs.
  vite: { build: { assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined) } },
  compressHTML: true,
});
