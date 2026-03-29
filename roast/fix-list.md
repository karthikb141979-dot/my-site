# LifeWise — Prioritised Fix List
*Output of the 5-person expert panel review.*

---

## P0 — Launch Blockers
*Do not deploy publicly until these are resolved.*

---

**P0-1: Subject cards do nothing on click**
- **Problem:** Cards have hover states and pointer cursor but no click action. Primary funnel entry point is broken.
- **Fix:** Open a lesson modal with at least one complete lesson, OR remove pointer/hover affordance entirely to signal informational-only.
- **Raised by:** Marcus, Ankit, Meera, Rohit (unanimous)
- **Effort:** Medium — needs at least one functional lesson built

---

**P0-2: No actual lessons exist**
- **Problem:** The site promises "a full learning path — clear steps, real-world application, and a quiz." None of this is accessible. The product described does not exist.
- **Fix:** Build ONE complete lesson end-to-end. Money Skills or Decision Making. Steps + quiz + feedback state. This single lesson proves the concept and unblocks everything else.
- **Raised by:** All five panelists
- **Effort:** Medium — the content exists in the copy files; needs UI implementation

---

**P0-3: "How It Works" Step 3 describes features that don't exist**
- **Problem:** "Correct answers earn a star. Wrong answers come with a clear explanation. Progress is tracked on your device automatically." None of this is functional on the current page.
- **Fix:** Either build a basic quiz (resolved by P0-2), or rewrite Step 3 to describe what actually happens today.
- **Raised by:** Marcus, Ankit
- **Effort:** Low (copy fix) or Medium (if building quiz)

---

**P0-4: Hero card creates false product impression**
- **Problem:** "Lesson 2 of 5 · 8 min read · 40% complete" implies a lesson system with progress tracking. This doesn't exist. Visitors will be misled.
- **Fix:** Change the hero card to show a static lesson *excerpt* — a quote from a lesson step, without the progress UI. Remove the "Lesson 2 of 5" and progress bar until the feature exists.
- **Raised by:** Marcus, Rohit
- **Effort:** Low — HTML/copy edit

---

**P0-5: Donation CTA leads to a generic contact form**
- **Problem:** "Donate to a Student's Future →" scrolls to a general contact form with no donation context, no amount guidance, no payment path. Donation intent is lost completely.
- **Fix (minimum):** Add a dedicated donate section above the contact form with: (a) a specific amount suggestion, (b) a real payment link (PayPal/Razorpay/UPI), (c) two sentences on where money goes and who decides. The contact form alone is not a donation mechanism.
- **Raised by:** Ankit, Meera, Rohit
- **Effort:** Low–Medium

---

**P0-6: Contact form doesn't actually send anything**
- **Problem:** Form submission simulates a send (1s timeout, clears fields) but no message is ever received. Visitors who reach out hear nothing back.
- **Fix:** Connect to a real backend — Formspree, EmailJS, Netlify Forms, or a simple mailto action. The simulation must be removed.
- **Raised by:** Marcus (implicit), Rohit
- **Effort:** Low

---

**P0-7: Testimonials look AI-generated / placeholder**
- **Problem:** "P — Parent — Son, age 13." No names, no locations, no photos. Actively damages trust.
- **Fix (minimum):** Remove the testimonials section entirely until real testimonials exist. A missing section is better than fake-looking ones.
- **Fix (ideal):** Collect 2–3 real testimonials from real users (even friends/family who tried a lesson) with first name, city, and one specific detail.
- **Raised by:** Rohit, Meera, Shreya
- **Effort:** Low (remove) or Medium (collect real ones)

---

**P0-8: "No overhead taken out" is an unverifiable claim**
- **Problem:** This is a bold financial promise with no mechanism behind it. No legal entity, no transparency report, no accountability layer described.
- **Fix:** Either (a) remove the claim until there's a structure behind it, or (b) replace with specific language: "100% of your contribution goes to the student directly — I cover platform costs personally."
- **Raised by:** Rohit
- **Effort:** Low — copy edit

---

## P1 — Important
*Fix soon after launch, within the first iteration.*

---

**P1-1: No founder identity**
- **Problem:** Anonymous platform asking parents to trust it with their children's education and asking donors to trust it with their money.
- **Fix:** Add one sentence to the About section: "I'm [Name], a supply chain professional with 25 years of experience. I built LifeWise because..." A name + one-line credential is enough. No full bio needed.
- **Raised by:** Rohit, Meera, Shreya
- **Effort:** Trivial

---

**P1-2: "We" vs "I" voice inconsistency**
- **Problem:** "What *we* teach" and "Something missing? Tell *me*" and "*I'll* read it" in the same site. Inconsistent — one line says startup, the next says solo founder.
- **Fix:** Choose "I" throughout. This is a one-person mission. The personal voice is the brand's strongest asset.
- **Raised by:** Shreya
- **Effort:** Low — find and replace across the page

---

**P1-3: About section has no real story**
- **Problem:** "Why this exists" is a list of observations about education gaps. Every EdTech company says the same things. The actual story — one person's career, the decision to give it away — isn't told.
- **Fix:** Replace the second paragraph with 2–3 sentences of real founder story. Specific, personal, human.
- **Raised by:** Shreya, Rohit
- **Effort:** Low — copy rewrite

---

**P1-4: "All Ages" is too vague**
- **Problem:** An 11-year-old and a 17-year-old have different needs. Parents don't know if the content is appropriate for their child's specific age.
- **Fix:** Add a simple age note to the subjects intro: "Written for ages 10 and up. Parents can guide younger children through each lesson." Or add a suggested starting point per age group.
- **Raised by:** Meera
- **Effort:** Low — copy addition

---

**P1-5: Page section order should be restructured**
- **Problem:** Current order: Hero → About → Subjects → How It Works → Donate → Testimonials → CTA → Contact. Social proof (testimonials) comes after the donation ask. "How It Works" comes after you've already shown all the subjects.
- **Fix:** Reorder: Hero → Stats → How It Works → About → Subjects → Testimonials → Donate → CTA → Contact.
- **Raised by:** Ankit
- **Effort:** Medium — HTML restructure

---

**P1-6: No email capture**
- **Problem:** A visitor who doesn't start a lesson immediately is lost forever. No newsletter, no waitlist, no re-engagement mechanism.
- **Fix:** Add a single-field "Get notified when new lessons launch →" after the subjects grid. Email only, no name required.
- **Raised by:** Ankit
- **Effort:** Low–Medium

---

**P1-7: Lesson time estimates missing from subject cards**
- **Problem:** The hero card says "8 min read" — but subject cards don't show estimated time. A parent planning a session needs to know.
- **Fix:** Add "~10 min" or "~8 min read" to each subject card below the title.
- **Raised by:** Meera
- **Effort:** Low

---

**P1-8: Mobile nav missing primary CTA**
- **Problem:** On mobile, the hamburger menu opens the nav links. The desktop "Start Learning" CTA button is not included.
- **Fix:** Add the CTA button inside the mobile nav menu.
- **Raised by:** Marcus
- **Effort:** Low

---

**P1-9: Amber contrast on small text (accessibility)**
- **Problem:** `#C8820A` on `#FEFCF5` may fail WCAG AA (4.5:1) at small text sizes. Subject card confidence tags and small amber text need checking.
- **Fix:** Run a colour contrast check. Either darken the amber slightly or use a different approach for small text.
- **Raised by:** Marcus
- **Effort:** Low

---

**P1-10: "Curricula" — wrong word for the brand**
- **Problem:** "Eight curricula. Eight areas of confidence." — This is academic vocabulary that contradicts the plain-language brand voice.
- **Fix:** Change to "Eight skills" or "Eight subjects."
- **Raised by:** Shreya
- **Effort:** Trivial

---

## P2 — Nice to Have
*Improve quality and conversion over time.*

---

**P2-1: "0 Logins Required" stat is an awkward metric**
- Reword to "No Account Ever" or replace with a more meaningful stat (e.g., "~10 min per lesson").

**P2-2: The hero float emojis (💰⭐❤️) feel arbitrary**
- Replace with emojis from the actual 8 subjects, or remove entirely.

**P2-3: OG tags / social sharing metadata missing**
- Add `og:title`, `og:description`, `og:image` for when links are shared on WhatsApp, Twitter, etc.

**P2-4: No favicon**
- Add a favicon (the LifeWise leaf mark works perfectly here as a 32x32 SVG).

**P2-5: Subject grid flash of empty content**
- Add a `<noscript>` fallback or skeleton loader while JS renders the cards.

**P2-6: Hero tags lead with objection-handling**
- "100% Free | No Sign-Up | All Ages | No Ads" — these are defences, not values. Consider leading with what it *is* before what it *isn't*.

**P2-7: Social sharing for completed lessons**
- When a user completes a lesson/quiz, offer a "Share what you learned" button. Free user acquisition.

**P2-8: Reduce Google Fonts payload**
- Current import loads 6+ Fraunces variants. Reduce to 3–4 axes actually used to improve page load time.

**P2-9: About section h2 has four forced `<br>` tags**
- Let CSS handle the line breaks instead of hardcoded breaks that may render oddly at mid-breakpoints.

**P2-10: "hello@lifewise.education" — verify this inbox exists**
- Confirm the email is monitored and not bouncing.

---

## Summary: The 3 Things That Matter Most

| Priority | Fix | Impact |
|----------|-----|--------|
| P0 | Build one complete lesson | Turns landing page into a product |
| P0 | Fix donation path | Turns a broken CTA into a real mechanism |
| P1 | Add founder name + story | Turns anonymous platform into trusted source |

Everything else improves quality. These three determine whether the site should be live at all.
