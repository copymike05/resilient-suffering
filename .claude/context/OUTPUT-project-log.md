[Do not write this manually. AI maintains this file automatically after every meaningful action.]

This is the project's persistent memory. AI reads it at the start of every session to restore context. It will contain:

- **Timestamped entries** — What was done and when
- **Decisions made** — What was decided and why, including alternatives that were considered
- **Architectural choices** — Technical decisions that affect the project long-term
- **Risks & open questions** — Things to watch out for in future development

## 2026-12-22 — Site revamp kickoff

- Client approved mockups for all pages: Home, About, The Book (new), Contact (new), plus a shared footer. Saved to `.claude/context/reference/mockups-approved-2026-12-22.pdf`.
- **Decision (pending):** the contact form and email signup have no backend, because GitHub Pages only serves static files. Mike is discussing the options with the client (a form service like Formspree, a mailto link, or an email list provider). Until then the forms are built for layout only.
- **Risk:** a form that looks real but sends nothing could lose messages if it goes live. Keep the forms hidden or clearly disabled on the live site until they are connected.
- Photos are duplicated across pages for now; the client is supplying new ones soon.
- **Fonts (from the mockup designer):** DM Serif Display for headings, the book title and banner captions; Cormorant Garamond italic for the book subtitle and endorsement quotes; Lora for body text and form fields; Montserrat (uppercase, letter-spaced) for the menu, small labels and buttons. They replace the current Arial and Times. **Decision: load from Google Fonts** as the designer specified. The no-third-party-links rule in CLAUDE.md is meant for Shopify stores, not this static site. Alternative considered: self-hosting in `assets/fonts/`. Full spec is in `.claude/context/reference/design-typography.md`.
- **Decision: missing content gets visible placeholder text in parentheses**, e.g. `(Price)`, `(Release date)`. Tim will likely write his own copy. Each placeholder also gets a `<!-- PLACEHOLDER -->` comment in the HTML, because real copy already contains parentheses (e.g. "(Chicago, IL)"). Search for that comment before launch to find everything still unfilled. Alternative considered: hiding the sections until the content exists.
- **Decision: work on main, no feature branch.** There's nothing to merge into until Mike has collaborator access to the client repo. Planning docs live in `.claude/features/feature-site-revamp/`. Because forms and placeholders aren't launch-ready, don't push revamp work to the live site until they're resolved.
- **Decision: shared header/footer injected by JavaScript** from one file, the same pattern as josephmullerfiction.com's `js/includes.js` (template strings → placeholder divs, script at end of body). Why: the site will likely grow, and one source prevents pages drifting. Trade-offs accepted: a brief flash on load, and no header/footer without JS. Alternatives considered: copying into each page; Jekyll (native to GitHub Pages); Eleventy (needs Actions deploy setup in the client repo).
- **Build complete (steps 6–10), awaiting Mike's QA:**
  - About rebuilt; the old `LEGACY` CSS was removed.
  - New `book.html` and `contact.html`.
  - New shared classes: `.columns` / `.columns--3`, `.section-heading`, `.purchase` (add formats by copying a `.purchase__option` card), `.endorsement`, `.form` / `.form__row` / `.form__field`, `.input`, `.contact-layout`.
  - 14 `<!-- PLACEHOLDER -->` notes remain.
  - **Launch blockers:** forms not connected (pressing submit reloads the page), the IngramSpark link, and the placeholder content.
- **Build progress (steps 1–5 of the plan):**
  - Google Fonts and base typography are in `css/global.css`, with font variables `--font-body`, `--font-heading`, `--font-accent` and `--font-ui`.
  - `scripts/includes.js` provides the shared header, footer, current-page marking, year and hamburger menu. `scripts/script.js` was deleted, as approved.
  - Shared components and the Home page are in `css/styles.css` and `index.html`.
  - About has only been wired to the new header and footer. It keeps its old layout via a `LEGACY` CSS block until step 6.
  - Tim's last name (Robinson) and contact email (trob644@gmail.com) came from Mike; the email is in the footer.
  - Small deviation from the plan: `.label` and `.btn` styles live entirely in `styles.css` with the other components, not partly in `global.css`.
- **Decision: hamburger menu on mobile** (Mike, to keep the header compact). The accessible toggle button lives in the shared header script (see above), so it isn't a separate component. Alternative considered: letting the links wrap onto two lines, which needs no JS.

### 2026-12-22 — QA Round 1 fixes

- **Sticky header** (Mike's request). Used `position: sticky`, not `fixed`: it keeps its own space, so the page needs no padding offset. `:root { scroll-padding-top: var(--header-height) }` keeps anchor links and keyboard focus out from under it. Watch for: anything later given `overflow: hidden` on an ancestor of the header (body, html) will silently break sticky.
- **Rule for `.split`: text always comes first in the HTML.** `.split--media-first` moves the photo left on desktop only (`order: -1`). This stops photos stacking back to back on mobile, and keeps screen-reader order the same as visual order.
- **Tim's name is now visible on Home** (byline plus the "Meet the author" heading) and in an About headline. Mike's concern: visitors should know who Tim is.
- **Open:** the Contact banner look (Mike deciding). Mobile-sized banner images are deferred until the client's new photos arrive: the banners are 2400px wide (310 to 380 KB) and phones load the full size.

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# OUTPUT-project-log.md — v1.0

# Shopify Developer

# by Mike Muller

# https://mike-muller.dev

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
