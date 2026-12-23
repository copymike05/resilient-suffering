# QA: Site Revamp

Feature spec: `.claude/features/feature-site-revamp/feature.md`
Implementation plan: `.claude/features/feature-site-revamp/OUTPUT-implementation-plan.md`

## How to Use This File

1. Run through the checklist after implementation. Check items that pass, and add notes on items that fail.
2. Tell AI to read this file. It will fix the issues and reset the checklist for another round.
3. Repeat until everything passes.
4. Previous rounds are kept as a log below the current round.

Preview with VS Code Live Server (or another local server). Test widths: about 375px (phone), 768px (tablet), 1024px (laptop), 1440px+ (desktop).

## Current Round (Round 1)

Status: Ready for testing (build complete 2026-12-22)

Claude's pre-checks (headless Chrome at 1440px and 375px):
- All four pages render and match the mockups.
- The hamburger opens and closes.
- One h1 per page; every image has alt text; `includes.js` passes a syntax check.
- Not tested by Claude: keyboard/Escape behavior, real devices, Live Server.

### Shared header and footer
- [x ] Header and footer appear on all four pages (Home, About, The Book, Contact)
- [x ] The current page's link is underlined in the header on each page
- [x ] The footer shows the current year and "(Contact email)"
- [x ] All header and footer links go to the right pages
- [x ] Page content doesn't jump down when the header appears
- [how do i check? ] No errors in the browser console on any page
I'd like a fixed header so the main menu shows, no matter where user is on the site


### Fonts and look
- [x ] Headings use DM Serif Display, body text Lora, subtitles/quotes Cormorant Garamond italic, menu/labels/buttons Montserrat uppercase
- [x ] Colors, card shapes, buttons and section bands match the mockups
- [x ] All banners (Home, About, Contact) are the same height at each screen size

### Home
- [x ] Matches mockup page 1 on desktop
- [x ] "Order the hardcover" opens a new tab
- [x ] "More about the book" goes to The Book page
- [x ] "Read my story →" opens About at the My story section, with the heading not hidden
- [x ] "About me" button goes to About
- [x ] Email signup band shows on Home only

### About
- [x ] Matches mockup page 2 on desktop
- [x ] Bio, My story (placeholder), credentials list and book strip all present
- [x ] "Get the book" goes to The Book page
See Stacked-Photos - Debugging Round 1. The two photos stack on top of each other on mobile view. Also wondering if both sections need some kind of headline.

### The Book
- [x ] Matches mockup page 3 on desktop
- [x ] "Order now" opens a new tab
- [x ] The IngramSpark note shows under the purchase box
- [x ] Three endorsement placeholder cards show

### Contact
- [x ] Matches mockup page 4 on desktop
- [x ] Dropdown options: Questions about the book / Speaking engagements / Other
- [ x] Clicking each field's label puts the cursor in that field
- [x ] Speaking and Other ways to connect cards show their placeholders
Banner image matches sizing on other pages but i don't like how it looks. WIll need to think about this one.

### Mobile (about 375px)
- [x ] Header shows the logo and hamburger; the four links are hidden
- [x ] Tapping the hamburger opens a dark-brown panel with the links stacked
- [x ] Tapping it again closes the panel
- [ x] Two-column sections stack, with nothing cut off or overlapping
- [ x] Book title and headings are readable, not oversized
- [ x] Banners keep the important part of the photo in view (e.g. the sapling on Home)
- [ x] Footer stacks neatly
- [ x] Contact form fields are full width and easy to tap
I'm noticing the photos, on mobile view, load a bit sluggishly. Faster than original site but I'm wondering what could be causing it. Also see note on About page.

### Accessibility
- [ x] Tab key reaches every link, button and form field in a sensible order, with a visible focus outline
- [x ] Hamburger can be opened with Enter/Space and closed with Escape (focus returns to the button)
- [x ] Every image has meaningful alt text
- [x ] Each page has one main heading (h1)

### Placeholders
- [x ] Searching the code for "PLACEHOLDER" lists every missing item (14 notes: price, release date, speaking topics, social links, endorsements, My story, book cover, IngramSpark link, contact form, email signup)
- [x ] "by Tim Robinson" on The Book page and trob644@gmail.com on Contact are correct
- [x ] Every placeholder is visibly in parentheses on the page
We barely mention his name. We need to make sure people actually know who this individual is.

### Known and accepted this iteration (not failures)
- Forms don't send anything yet
- IngramSpark buttons open a new tab to "#" until the URL exists
- Photos are duplicated across pages

## Previous Rounds

[Empty on first generation. After each QA round, AI moves the completed round here with results preserved.]
