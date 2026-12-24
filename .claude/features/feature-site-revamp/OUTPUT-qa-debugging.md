# QA: Site Revamp

Feature spec: `.claude/features/feature-site-revamp/feature.md`
Implementation plan: `.claude/features/feature-site-revamp/OUTPUT-implementation-plan.md`

## How to Use This File

1. Run through the checklist after implementation. Check items that pass, and add notes on items that fail.
2. Tell AI to read this file. It will fix the issues and reset the checklist for another round.
3. Repeat until everything passes.
4. Previous rounds are kept as a log below the current round.

Preview with VS Code Live Server (or another local server). Test widths: about 375px (phone), 768px (tablet), 1024px (laptop), 1440px+ (desktop).

## Current Round (Round 2)

Status: Ready for testing (2026-12-22)

What changed since Round 1:
- The header is sticky: it stays at the top while you scroll, on every page and screen size.
- In two-column sections, the text now comes before the photo when stacked on mobile. The two About photos are no longer back to back, and Home's "Meet the author" now shows text first, then the portrait.
- About bio has a headline: "Pastor and board-certified chaplain" label + "Meet Tim Robinson".
- Tim's name is more visible on Home: "by Tim Robinson" on the book card, and the "Meet the author" heading is now "Tim Robinson".

How to check the console: open the page, press F12 (or right-click → Inspect), and click the **Console** tab. Red messages are errors. Grey or yellow ones from browser extensions (e.g. Loom) can be ignored. Repeat on each page.

### Shared header and footer
- [ ] Header and footer appear on all four pages (Home, About, The Book, Contact)
- [ ] The current page's link is underlined in the header on each page
- [ ] The footer shows the current year and trob644@gmail.com
- [ ] All header and footer links go to the right pages
- [ ] Page content doesn't jump down when the header appears
- [ ] No red errors in the browser console on any page (see "How to check the console" above)
- [ ] NEW: Scroll down on each page: the header stays pinned at the top and content scrolls underneath it
- [ ] NEW: On mobile, scroll down, then open the hamburger: the panel opens right under the pinned header

### Fonts and look
- [ ] Headings use DM Serif Display, body text Lora, subtitles/quotes Cormorant Garamond italic, menu/labels/buttons Montserrat uppercase
- [ ] Colors, card shapes, buttons and section bands match the mockups
- [ ] All banners (Home, About, Contact) are the same height at each screen size

### Home
- [ ] Matches mockup page 1 on desktop
- [ ] NEW: Book card shows "by Tim Robinson" under the subtitle
- [ ] NEW: "Meet the author" heading reads "Tim Robinson"; photo still on the left on desktop
- [ ] "Order the hardcover" opens a new tab
- [ ] "More about the book" goes to The Book page
- [ ] "Read my story →" opens About at "Tim's story", with the heading visible below the pinned header (not hidden behind it)
- [ ] "About me" button goes to About
- [ ] Email signup band shows on Home only

### About
- [ ] Matches mockup page 2 on desktop (now with the "Meet Tim Robinson" headline)
- [ ] Bio, Tim's story (placeholder), credentials list and book strip all present
- [ ] "Get the book" goes to The Book page
- [ ] NEW: On mobile, the order is: Meet Tim Robinson text → portrait → Tim's story text → hospital photo (no two photos back to back)
- [ ] NEW: On desktop, the hospital photo is still on the left of "Tim's story"

### The Book
- [ ] Matches mockup page 3 on desktop
- [ ] "Order now" opens a new tab
- [ ] The IngramSpark note shows under the purchase box
- [ ] Three endorsement placeholder cards show

### Contact
- [ ] Matches mockup page 4 on desktop
- [ ] Dropdown options: Questions about the book / Speaking engagements / Other
- [ ] Clicking each field's label puts the cursor in that field
- [ ] Speaking and Other ways to connect cards show their placeholders

### Mobile (about 375px)
- [ ] Header shows the logo and hamburger; the four links are hidden
- [ ] Tapping the hamburger opens a dark-brown panel with the links stacked
- [ ] Tapping it again closes the panel
- [ ] Two-column sections stack text first, then photo, with nothing cut off or overlapping
- [ ] Book title and headings are readable, not oversized
- [ ] Banners keep the important part of the photo in view (e.g. the sapling on Home)
- [ ] Footer stacks neatly
- [ ] Contact form fields are full width and easy to tap
- [ ] The pinned header doesn't feel like it takes too much of the screen

### Accessibility
- [ ] Tab key reaches every link, button and form field in a sensible order, with a visible focus outline
- [ ] When tabbing down the page, the focused item is never hidden behind the pinned header
- [ ] Hamburger can be opened with Enter/Space and closed with Escape (focus returns to the button)
- [ ] Every image has meaningful alt text
- [ ] Each page has one main heading (h1)

### Placeholders
- [ ] Searching the code for "PLACEHOLDER" lists every missing item (14 notes: price, release date, speaking topics, social links, endorsements, Tim's story, book cover, IngramSpark link, contact form, email signup)
- [ ] "by Tim Robinson" on Home and The Book, and trob644@gmail.com on Contact, are correct
- [ ] Every placeholder is visibly in parentheses on the page

### Known and accepted this iteration (not failures)
- Forms don't send anything yet
- IngramSpark buttons open a new tab to "#" until the URL exists
- Photos are duplicated across pages
- Contact banner look: Mike is deciding on this separately (open item, not part of this round)
- Mobile photo loading speed: see Round 1 notes. Deferred until the client's new photos arrive.

## Previous Rounds

### Round 1 (2026-12-22)

Status: Mostly passed, with 4 follow-ups

#### Shared header and footer
#### [PASS] Header and footer appear on all four pages (Home, About, The Book, Contact)
#### [PASS] The current page's link is underlined in the header on each page
#### [PASS] The footer shows the current year and "(Contact email)"
#### [PASS] All header and footer links go to the right pages
#### [PASS] Page content doesn't jump down when the header appears
#### [SKIPPED] No errors in the browser console on any page
**User feedback:** "how do i check?"
**Fix:** Added step-by-step console instructions at the top of Round 2.

#### [FAIL] (Request) Fixed header
**User feedback:** "I'd like a fixed header so the main menu shows, no matter where user is on the site"
**Fix:** `.site-header` changed from `position: relative` to `position: sticky; top: 0` (css/styles.css). I used sticky rather than fixed: it keeps its space in the layout, so no padding hacks are needed and the hamburger dropdown still positions off it. Added `scroll-padding-top: var(--header-height)` on `:root` so in-page links (#my-story) and keyboard focus stop below the header instead of behind it.

#### Fonts and look
#### [PASS] Headings use DM Serif Display, body text Lora, subtitles/quotes Cormorant Garamond italic, menu/labels/buttons Montserrat uppercase
#### [PASS] Colors, card shapes, buttons and section bands match the mockups
#### [PASS] All banners (Home, About, Contact) are the same height at each screen size

#### Home
#### [PASS] Matches mockup page 1 on desktop
#### [PASS] "Order the hardcover" opens a new tab
#### [PASS] "More about the book" goes to The Book page
#### [PASS] "Read my story →" opens About at the My story section, with the heading not hidden
#### [PASS] "About me" button goes to About
#### [PASS] Email signup band shows on Home only

#### About
#### [PASS] Matches mockup page 2 on desktop
#### [PASS] Bio, My story (placeholder), credentials list and book strip all present
#### [PASS] "Get the book" goes to The Book page
#### [FAIL] Mobile stacking of photos + section headlines
**User feedback:** "See Stacked-Photos - Debugging Round 1. The two photos stack on top of each other on mobile view. Also wondering if both sections need some kind of headline."
**Fix:** Cause: the bio split had its photo last, and the story split (`.split--media-first`) had its photo first in the HTML, so on mobile they ended up back to back. New rule: splits always put text first in the HTML. `.split--media-first` now moves the photo left with `order: -1` on desktop only (css/styles.css; HTML reordered in about.html and index.html). On mobile every section now leads with its heading, and screen-reader order matches. Side effect: Home's "Meet the author" also shows text before the portrait on mobile. Added a headline to the About bio: label "Pastor and board-certified chaplain" + h2 "Meet Tim Robinson". ("Tim's story" already had one.)

#### The Book
#### [PASS] Matches mockup page 3 on desktop
#### [PASS] "Order now" opens a new tab
#### [PASS] The IngramSpark note shows under the purchase box
#### [PASS] Three endorsement placeholder cards show

#### Contact
#### [PASS] Matches mockup page 4 on desktop
#### [PASS] Dropdown options: Questions about the book / Speaking engagements / Other
#### [PASS] Clicking each field's label puts the cursor in that field
#### [PASS] Speaking and Other ways to connect cards show their placeholders
**User feedback (open item):** "Banner image matches sizing on other pages but i don't like how it looks. WIll need to think about this one."
**Fix:** None yet. Waiting on Mike's direction (or the client's new photos).

#### Mobile (about 375px)
#### [PASS] Header shows the logo and hamburger; the four links are hidden
#### [PASS] Tapping the hamburger opens a dark-brown panel with the links stacked
#### [PASS] Tapping it again closes the panel
#### [PASS] Two-column sections stack, with nothing cut off or overlapping
#### [PASS] Book title and headings are readable, not oversized
#### [PASS] Banners keep the important part of the photo in view (e.g. the sapling on Home)
#### [PASS] Footer stacks neatly
#### [PASS] Contact form fields are full width and easy to tap
**User feedback (question):** "I'm noticing the photos, on mobile view, load a bit sluggishly. Faster than original site but I'm wondering what could be causing it."
**Fix:** Investigated, no change yet. Two causes:
1. The screenshot shows DevTools throttling set to "Fast 4G", which deliberately slows loading.
2. The banners are CSS backgrounds at 2400px wide (about 310 KB and 380 KB). Phones download the full desktop size, and the browser only finds them after the CSS loads.

The real fix is smaller mobile versions (about 1200px, roughly 100 KB) swapped in with a media query. Deferred until the client's new photos arrive, so the work isn't done twice.

#### Accessibility
#### [PASS] Tab key reaches every link, button and form field in a sensible order, with a visible focus outline
#### [PASS] Hamburger can be opened with Enter/Space and closed with Escape (focus returns to the button)
#### [PASS] Every image has meaningful alt text
#### [PASS] Each page has one main heading (h1)

#### Placeholders
#### [PASS] Searching the code for "PLACEHOLDER" lists every missing item (14 notes)
#### [PASS] "by Tim Robinson" on The Book page and trob644@gmail.com on Contact are correct
#### [PASS] Every placeholder is visibly in parentheses on the page
**User feedback:** "We barely mention his name. We need to make sure people actually know who this individual is."
**Fix:** Tim's name was missing from visible text on Home entirely. Added "by Tim Robinson" to the Home book card (reuses `.book-promo__byline`), changed the "Meet the author" h2 from "Pastor and board-certified chaplain" to "Tim Robinson", and added "Meet Tim Robinson" on About. Further options were suggested to Mike but not done (see chat): page titles and the footer copyright line.
