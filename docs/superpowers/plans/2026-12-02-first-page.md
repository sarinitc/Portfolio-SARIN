# First page implementation plan

**Goal:** Adapt the supplied scrolling portfolio reference to Cheav Sarin's existing Next.js homepage.

**Architecture:** Keep the existing localized App Router, typed data, theme provider, and reusable components. Compose the complete homepage from server-rendered sections, retaining client components for interactive controls.

**Design:** Soft pink/cyan/lavender background, compact centered header, large multicolor name, split developer illustrations, teal-to-purple section titles, rectangular translucent cards, and a compact footer. Keep Cheav Sarin's identity and supplied content, confirmed by the user. Empty history and project arrays do not create invented claims.

**Constraints:** No new dependencies; preserve English/Khmer, light/dark/system, accessibility, reduced motion, and existing project routes. This is work in the existing local project; no hosted Site requested. The directory is not a Git repository, so work directly in the supplied workspace.

## Tasks

- [ ] Update shared palette, spacing, header, hero, About, footer, and homepage composition.
- [ ] Add original code-native developer illustrations for hero and About (parallel).
- [ ] Implement data-driven lower sections and bilingual contact copy (parallel).
- [ ] Format changed files, run TypeScript, lint, and production build.
- [ ] Inspect desktop/mobile layouts and theme/language controls using the available browser.

## Review focus

- Missing contact, CV, social, and personal-history data must not create misleading or broken links.
- Khmer headings must fit without clipping; language switching preserves the route.
- Header and cards must fit mobile without horizontal scrolling.
- Dark theme and reduced motion must remain usable.
- Existing projects routing and metadata must still build successfully.

## Validation approach

This is a reversible presentation change; use existing static checks and browser interaction checks rather than tests that mirror markup. Inspect assembled components independently before completion.
