# Marcus Tan — Product Designer Review
*Visual hierarchy, CTAs, whitespace, mobile responsiveness, load time. What's broken?*

---

## Overall Verdict: A Beautiful Shell. The Interior Doesn't Exist.

The design is genuinely good. The palette is distinctive, the typography is confident, the spacing is generous. For a single-page marketing site, the visual execution is above average. But the site makes product promises it cannot keep — and that gap is a UX catastrophe waiting to happen.

---

## What's Working

**Palette and typography are strong.** Forest green + amber on cream is not a standard EdTech choice, and it pays off. The Fraunces/DM Sans pairing works — Fraunces brings editorial warmth, DM Sans keeps body copy readable. The type scale hierarchy is clear.

**Section contrast is well managed.** The dark donate section breaks the visual rhythm intentionally. The amber CTA banner is a strong interruption. The alternating backgrounds (cream → cream-alt → white → forest → cream → amber-light) create a natural scroll rhythm.

**The hero card animation is a nice touch.** The `heroFloat` animation and the `fillBar` progress bar create a sense of life without being distracting.

**Scroll reveal is well implemented.** Staggered delays on adjacent elements feel natural, not gimmicky.

---

## What's Broken

### 1. CRITICAL: The subject cards do nothing on click.
This is the most serious UX failure on the site. The subject cards have:
- A hover state (lift, border colour, top accent bar reveal)
- An `article` element wrapper (semantic, suggests content)
- A "Builds X confidence" badge that implies depth

Every signal says: **click me, there's something here.** But click one, and nothing happens. No modal. No page. No lesson. The user is left in a dead end with zero feedback.

A user who gets burned by this once won't trust the site again. The CTA in the hero says "Start Learning Free" and takes you to these cards. The promise is made, then immediately broken.

**Fix:** Either (a) open a lesson modal with at least sample content, (b) disable the hover state and remove pointer cursor entirely to signal these are informational only, or (c) add a "Coming Soon" state. Any of these is better than silent failure.

### 2. CRITICAL: The hero card is false advertising.
The floating hero card shows:
- "Decision Making — Lesson 2 of 5"
- "8 min read"
- "40% complete"
- A filled progress bar

None of this is real. The lesson system doesn't exist. There are no progress states, no "Lesson 2 of 5" navigation, no completion tracking beyond a simple localStorage counter. A user who sees this card and expects an interactive lesson experience will be confused immediately.

**Fix:** Replace with a static "preview" of lesson content — show the first step of a lesson as a quote or concept, without implying a progress/tracking system that doesn't exist.

### 3. The "How It Works" section describes a product that doesn't exist.
Step 3 says: *"Correct answers earn a star. Wrong answers come with a clear explanation. Progress is tracked on your device automatically."*

The quiz system is not on this page. Progress tracking via localStorage is a concept, not a feature. The stars aren't visible anywhere.

**Fix:** Either build even a minimal version of the quiz, or rewrite step 3 to describe what actually happens today.

### 4. Subject cards — no click target, no lesson entry point.
Related to issue 1 but distinct: even if you add lesson content, the cards need a clear "Start Lesson →" action that users can click. Right now, the entire card is technically hoverable but there's no button or link affordance. On touch devices (where hover doesn't exist), there's zero indication these cards are interactive.

### 5. Colour contrast issue — amber on cream.
`#C8820A` (amber) on `#FEFCF5` (cream) at small text sizes likely fails WCAG AA (4.5:1 minimum). The subject card confidence tags, the footer copy, and any small amber text should be checked. The large amber headings (hero "Free." and wordmark "Wise") are probably fine but verify.

### 6. Subject grid flash of empty content.
The subjects grid is empty on initial HTML render. JS renders the cards after page load. On slow connections or with JS disabled, users see an empty grid section. There's no fallback, no skeleton loader, no `<noscript>` message.

**Fix:** Add `<noscript>` content, or render the cards server-side / as static HTML. Minimum: add a loading state via CSS.

### 7. Mobile nav is incomplete.
On mobile, the hamburger opens the nav links. But the "Start Learning" CTA button that exists in the desktop nav disappears on mobile (it's hidden along with the links, but the mobile menu only shows the links, not the CTA). A mobile user has no prominent CTA in the nav.

**Fix:** Include the CTA button in the mobile menu.

### 8. The floating hero emojis feel arbitrary.
💰 ⭐ ❤️ are floating around the hero card. These three emojis feel random — there's no visual logic connecting them to the card or to each other. The animation (`floatOrbit`) draws attention to them but they're decorative noise.

**Fix:** Either use emojis that correspond to specific subject cards, or remove them. The hero card is strong enough without them.

### 9. The "About" h2 is four forced line breaks.
```html
Confidence isn't a<br>
personality trait.<br>
It's a product of<br>
understanding.
```
Four forced breaks creates a very narrow column at large sizes and may render awkwardly at mid-breakpoints. Let the line breaks flow naturally with CSS width control.

### 10. The donate CTA leads to the contact form.
"Donate to a Student's Future →" scrolls to `#contact`, which is a general contact form. The donation intent is lost. A user ready to donate hits a generic form with no donation-specific context or amount guidance.

---

## Load Time Notes

The Google Fonts request loads Fraunces and DM Sans with many axis variants (ital, opsz, wgt). This is heavier than necessary. For the current usage, loading fewer variants would reduce render-blocking font load.

Estimated weight concern: the current `@import` loads 6+ font instances. Could be reduced to 3–4 with no visual difference.

---

## Top 3 Fixes

1. **Subject cards must do something on click.** Any response is better than silence.
2. **Rewrite or remove the "How It Works" step 3** to not promise features that don't exist.
3. **Fix the hero card** — it should look like a teaser, not a live product UI.
