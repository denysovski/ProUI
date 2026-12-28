# Intake questions

The first thing ProUI does on a new website. Ask with the question tool (multiple choice; the user can always
type their own answer), at most four questions per round. Skip any question the request already answers, and
skip a whole round when it does not apply (no effects round for an effect level of None). Write every answer into
`proui/DECISIONS.md` under Intake; later stages read them from there.

Six rounds. Rounds 1, 2, 3 and 6 are always asked; rounds 4 and 5 only when they apply. The intake is the
only place ProUI asks many questions at once; after it, it asks only where a step says the person chooses or agrees.

## Round 1: the kind of site

**What kind of website is it?**
- Business or service (restaurant, clinic, studio, trades)
- Shop
- Product, SaaS or app
- Landing page for one launch or campaign
- Portfolio or creative work
- Personal site or blog
- Dashboard or app

**What should it feel like?**
- Modern: current, bold, animated
- Classic and timeless: calm, trustworthy, nothing trendy
- Old-school or retro: pixel, terminal, print, Y2K
- Editorial or magazine: type-led, long reading
- Minimal: as little as possible
- Playful: colourful, bouncy, fun
- Luxury: dark, quiet, premium

**How much effect should it have?**
- None: calm and fast, only hover, focus and press
- Subtle: gentle motion and hover depth
- Modern: animated headlines, gradients, one shader or glass element
- Immersive 3D: 3D scenes, tunnels, particles, scroll-driven sequences

**Light, dark or colourful?**
- Light
- Dark
- Colourful, with gradients
- Let ProUI decide

## Round 2: the practical side

**What is the one thing a visitor should do?**
- Book or reserve
- Buy
- Contact or call
- Sign up, start a trial or join a waitlist
- Read or learn

**Which technology?**
- Plain HTML and CSS
- React / Next.js (needed for most of the effects library and 3D)
- Already decided in this project
- Let ProUI decide

**What content exists?**
- Texts and photos are ready
- Some of it
- Nothing yet

**Languages and size?**
- One language, one page
- One language, several pages
- Several languages

## Round 3: screens, speed and offline

**Where will most people use it?**
- Mostly phones
- Mostly desktop
- Both equally
- Also tablets, large screens or a TV or kiosk

**Which screens must it look designed for, not just fit?** (multiple answers)
- Phone (360 to 430 px)
- Tablet (768 to 1024 px, portrait and landscape)
- Laptop and desktop (1280 to 1440 px)
- Large screens (1920 px and wider)

**Does it need to feel like an app?**
- No, it is a website
- Yes: instant feedback, skeletons, optimistic actions (`IN` rules)
- Yes, and it must keep working offline and send later (offline queue, `IN-08`)

**Who must be able to use it?**
- Everyone: WCAG 2.2 AA (default)
- AA, plus a legal requirement (public sector, EU Accessibility Act for shops and services)
- Let ProUI decide

## Round 4: effects, 3D and sound (only when the effect level is above None)

**How many effects or 3D elements?**
- A couple
- A few
- As many as fit the style
  The answer is the effect budget (`EF-20`). Skip when the user already said ("only two 3D models").

**Which signature moment, if any?** (multiple answers; each one counts against the budget)
- A 3D scene or object (React Three Fiber)
- Liquid glass navigation or panels
- A shader gradient or liquid chrome logo
- Tunnel, particle morph, physics or fluid hero
- None, keep it to motion and hover
  These tools are used only when chosen here ([code/toolkit/ui-libraries.md](../../../code/toolkit/ui-libraries.md)).

**Which hero?** Offer the three patterns from [pages/landing/HEROES.md](../../../pages/landing/HEROES.md) that fit the kind of
site and the effect level, plus "Let ProUI decide".

**Interface sounds?**
- No (default)
- Yes
  Only a clear Yes adds sound, from the ProUI set or [Bencho](https://bencho.dev) (`motion/sounds/README.md`).

## Round 5: being found and selling (only for public sites)

**Does it need to be found on Google and in AI answers?**
- Yes, and the domain is bought
- Yes, but there is no domain yet (ProUI says to buy one first, `SEO-30`)
- Only by people who get the link
- Not sure

**Where are the visitors?** Countries and languages, and whether it is a local business with an address or a
service area (Google Business Profile, `SEO-32`).

**What counts as success, and should it be measured?** (multiple answers; [grow/analytics/PLAN.md](../../../grow/analytics/PLAN.md))
- A sent form
- A phone call
- A booking or purchase
- Measure it after consent with GA4 (default), add Clarity heatmaps, or no analytics

**What proof exists today?** (multiple answers)
- Reviews or ratings
- Customer logos or case studies
- Numbers (users, orders, years)
- Press or awards
- Nothing yet
  Proof sections are built only from what is real (`CP-14`).

**How much persuasion is welcome?**
- Calm: facts and proof only
- Standard: proof, a recommended plan, honest urgency when it is true
- Strong sales page: the full set of honest techniques ([grow/psychology/](../../../grow/psychology/README.md))
  Fake scarcity, fake timers and dark patterns are never built, whatever the answer.

## Round 6: safety and quality

**What does the site handle?** (multiple answers)
- Only pages and a contact form
- Accounts, a database or uploads
- Payments or orders
- An admin area, an API or an AI feature
- Health, finance, children's data or money between users
  This sets the security checklist level and the test level ([code/security/LEVELS.md](../../../code/security/LEVELS.md)).

**How far should security testing go?**
- Automated scan and code review (levels 1 and 2)
- Also attack our own staging site (level 3)
- We will book a professional test too (level 4)
- Let ProUI decide from the answers above

**Is this a prototype or a product?**
- A prototype to show an idea: fast, the rules still apply, the cleanup is light
- A product that goes live: every checking step, tests where the risk is (`CQ-07`)
- Already live, we are improving it: surgical changes only (`CQ-05`)

**What matters most?** (pick up to two)
- How it looks
- Speed
- Conversions
- Being found
- Accessibility
- Security

## Follow-ups when needed

- A service business: "Do you sell fixed packages, prices per job, or custom quotes? Send the prices if you
  have them." The answer picks the pricing model (`pages/blueprints/pricing.md`).
- A company with many pages or audiences: "Which departments or contacts should visitors reach (sales,
  support, press, careers, locations)?" (`pages/blueprints/contact.md`, `pages/blueprints/footer.md`).
- Immersive 3D or modern on plain HTML: "The 3D components are React. Use React for the site, add one React
  section, or rebuild the effect without React?"
- A dashboard: "Which question should the dashboard answer first, and who asks it how often?"
- A shop: "How many products, which payment and shipping providers, and do you have photos of each product on
  plain white?" (`CM-01`).
- Being found: "Should AI search tools be allowed to read the site (ChatGPT, Perplexity), and AI training bots?"
  (`grow/seo/AI-ANSWERS.md`).
- Legal: who runs the site (company name, ID, address), does it collect data, is it sold to EU consumers.

## If the user says "decide yourself"

Pick the most likely answers from the request and the defaults below, write them at the top of
`proui/DECISIONS.md` under "Assumed", and continue.

- **Effect level**: Subtle
- **Screens**: phone, tablet, desktop
- **App feel**: instant feedback for anything interactive; offline only for apps people use on the move
- **Sound**: No
- **Persuasion**: Standard
- **Security**: the level the data requires; test levels 1 to 3 for anything with accounts
- **Prototype or product**: product
