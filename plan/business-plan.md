# OKart Studio: art lessons for adults (business plan)

*Prepared 2 December 2026 for Olga Kharchuk. Area: Erin Mills, Central Erin Mills and Churchill Meadows, Mississauga (Eglinton, Winston Churchill, Erin Mills Pkwy, Dundas). Prices are typical GTA ranges. Before you publish, check the prices of 3–4 local teachers.*

---

## 1. The idea in one paragraph

You are a working painter. Your large botanical canvases in oil and acrylic are your proof, so you don't need to convince anyone you can paint. You sell **adults the chance to learn from a real artist, close to home, in a small and relaxed setting**. Most local art classes are either for kids, cheap city rec classes that fill up in minutes, or paint-and-sip nights where everyone copies the same picture. Your gap: **real painting skills for grown-ups, taught personally, in their own neighbourhood.**

**Who buys:**

| Who | What they want | What they buy |
|---|---|---|
| Beginners 30–65 ("I always wanted to paint") | Permission, patience, a good first result | Private lessons, then group classes |
| Returning painters, retirees | Technique, feedback, a regular routine | Weekly private lesson |
| Families and households | Creative time together at home, with a real artist | Artist by the hour |
| People who like company and a fixed routine | A small class, a set day, new friends | Group classes (from February) |

---

## 2. How you make money: three offers

Three offers are easy for people to choose from and easy for you to explain in one Instagram post.

| Offer | Format | Price | Why it exists |
|---|---|---|---|
| **1. Private lesson** | 1:1, 90 min, at the client's home | **$55** (pack of 4: **$200**) | Easiest to start with 0 students |
| **2. Artist by the hour** | Olga at the client's home, 2 h minimum; the client decides how to use the time | **$40 / hour** (2 h = $80) | Bigger bookings per visit: lessons, painting together, help finishing a piece, family afternoons |
| **3. Group classes** *(from February 2027)* | 6 weekly classes × 2 h, max 6 students, Wednesday evenings or Saturday mornings | **$240** for 6 (early bird $215 until 15 Jan) | Paid up front; community; your main income engine once it fills |

**Rules that protect your income:**

1. **Materials are included** in every price. Adults hate buying the wrong supplies, and it makes the price feel generous. Materials cost about $6–12 per person per session (see costs below).
2. **Sell packs and courses, not single lessons.** A 4-pack or a 6-week group means 4–6 paid sessions from one decision.
3. **Payment is required to hold the spot.** You confirm, they pay, the time is theirs. No payment within 24 hours means the time is released.
4. **Cancellation policy:** free reschedule up to 24 h before; full refund if they cancel 48 h or more before; under 24 h the lesson counts as used (one courtesy reschedule per client).

---

## 3. What it costs you

| Cost | Approximate | Notes |
|---|---|---|
| Starter materials for 6 students (easels, brushes, palettes, aprons, drop cloths) | $400–600 once | Buy in January sales; reuse for years |
| Paint, canvas boards, paper per student-session | $6–12 | Canvas boards in bulk; student-grade acrylics for beginners |
| Room for group classes | $30–60 / hour | City of Mississauga community centre rooms (Erin Meadows, South Common, Churchill Meadows) or a café back room. Check current rates and book a term at a time |
| Liability insurance | $300–600 / year | Needed for teaching in clients' homes and in rented rooms. Ask about a "teaching artist" or small-business general liability policy |
| Payment fees (Stripe) | 2.9% + $0.30 per card payment | On a $55 lesson that is about $1.90. Interac e-Transfer is usually free |
| Website hosting | $0–15 / month | This site is static, so it can live on your current okart.gallery hosting |
| Booking form service (Formspree) | $0 | Free plan: 50 requests a month |
| Marketing (flyers, boosted posts) | $50–150 / month | First 3 months only, then mostly word of mouth |

**Travel:** charge a $10 travel fee outside the core area (Erin Mills, Central Erin Mills, Churchill Meadows, Streetsville).

---

## 4. What you can earn: three realistic stages

The numbers below are **after materials and room costs, before income tax**. Hours are teaching hours per month; add travel time on top.

### Stage 1: Months 1–3 (getting started)
| Source | Volume | Monthly |
|---|---|---|
| Private lessons | 4 regular students × 4 lessons × $55 | $880 |
| Artist by the hour | 5 visits × 2 h × $40 | $400 |
| − materials | | −$200 |
| **Total** | about 34 hours a month (8 a week) | **≈ $1,050** |

### Stage 2: Months 4–6 (group classes running)
| Source | Volume | Monthly |
|---|---|---|
| Private lessons | 6 students × 4 lessons × $55 | $1,320 |
| One group of 6 | 6 × $240, spread over 1.5 months | $960 |
| Artist by the hour | 6 visits × 2.5 h × $40 | $600 |
| − materials and room | | −$550 |
| **Total** | about 60 hours a month (14 a week) | **≈ $2,300** |

### Stage 3: Months 7–12 (full schedule)
| Source | Volume | Monthly |
|---|---|---|
| Private lessons | 8 students × 4 lessons × $55 | $1,760 |
| Two groups of 6 | 12 students | $1,920 |
| Artist by the hour | 10 visits × 2.5 h × $40 | $1,000 |
| − materials and room | | −$900 |
| **Total** | about 90 hours a month (21 a week) | **≈ $3,750** |

**Your best hours are evenings (6:30–9 pm) and Saturday/Sunday mornings.** That is when working adults are free. Retirees prefer weekday mornings and early afternoons, so you can fill the week from both ends.

---

## 5. How booking and payment work (the system on your site)

```
Client                         You                              Client
──────                         ───                              ──────
1. Picks a lesson, a date  →   2. Get an email with the    →    3. Pays the secure
   and a time on the site         request. Check your             card link (or Interac)
   (no payment yet)               calendar. Open studio.html,     within 24 h. The spot
                                  pick "Confirm" and send the     is theirs.
                                  ready-made email with the
                                  payment link.
```

**What you need to set up once (about 1 hour):**

1. **Formspree** (formspree.io, free): create a form, copy its address (it looks like `https://formspree.io/f/abcd1234`) into `config.js` → `formEndpoint`. Until you do this, the site opens the client's email app with the request filled in. That works, but it is less smooth.
2. **Stripe** (stripe.com, free to open; you pay only the 2.9% + 30¢ fee): create one **Payment Link** for each lesson type. For per-person lessons, turn on "Let customers adjust quantity". Paste each link into `config.js` → `payLink`. Stripe deposits the money into your bank account every few days.
3. **Interac e-Transfer** (optional, free): put your e-Transfer email in `config.js` → `interacEmail`. The confirmation email then offers both options.
4. Put your real **email and phone** in `config.js`.

**Your daily routine:** check new requests in the morning and evening. Open `studio.html`, fill in the request, and press **Confirm**, **Suggest another time** or **Decline**. Then send the email it writes for you. When the Stripe payment notification arrives, add the lesson to your calendar.

**When to upgrade:** if you reach more than 15 bookings a week, think about **Square Appointments** (free plan for one person; it works in Canada). It can do "request, then approve, then charge the saved card" automatically, with a calendar and reminders. Your website can link to it instead of the built-in form.

---

## 6. Business setup checklist (Ontario)

- [ ] **Name:** if you trade as "Olga Kharchuk" you don't have to register anything. To use "OKart Studio", register a sole proprietorship name on the Ontario Business Registry (about $60, valid 5 years).
- [ ] **Separate bank account** for the studio (a personal second account is fine at the start).
- [ ] **Liability insurance** before the first lesson in someone's home.
- [ ] **HST:** you don't need to register until you earn over **$30,000** in four consecutive quarters (the "small supplier" rule). Watch it in Stage 3.
- [ ] **Income tax:** report it as self-employment income (form T2125). Keep receipts for materials, room rental, insurance, your phone, website and the business part of car mileage.
- [ ] **Simple records:** one spreadsheet with date, client, lesson, amount, how paid, and cost.
- [ ] **Waiver and photo consent** in the confirmation email ("By paying you agree to the studio policy" plus a link). Always ask before posting a student's painting.

---

## 7. Getting your first 10 students (December–February)

**December (now): announce the 3 offers.** Post the launch, "Meet your teacher" and "3 ways to paint with me" posts. Book first private lessons and Artist by the hour visits for January, and open early-bird reservations for the February group classes.

**January: "New year, new hobby".** This is the strongest month of the year for adult classes. Fill your weeks with private lessons and Artist by the hour visits, and take reservations for the first group classes and 6-week course, which start in **February** (early-bird price until 15 January). Book the room for February now.

**Channels, from most to least effective for this area:**

1. **Your Instagram (@okart.gallery):** you already have painting content. Add a "Lessons" highlight, a link in your bio to the booking page, and 2 reels a week showing hands mixing colour and a student's before and after (with permission).
2. **Local Facebook groups:** Erin Mills, Churchill Meadows and Central Erin Mills community groups, Mississauga moms groups, and Ukrainian community groups in Mississauga. Post helpful content (a small painting tip) with your offer at the end, not ads.
3. **Google Business Profile** (free): category "Art school" or "Art studio". Ask every student for a review. People search "painting classes for adults Mississauga".
4. **Free 45-minute demo** at a Mississauga Library branch (Erin Meadows, South Common, Churchill Meadows). Libraries welcome free adult programs, and you collect email addresses.
5. **Flyers with a QR code** at cafés, art supply stores, yoga studios, and condo and community notice boards around Erin Mills Town Centre.
6. **Nextdoor:** neighbours recommending neighbours works well for home tutoring.
7. **Your art shows:** at every fair and gallery event, put a small sign next to your work: "I teach. Ask me."

**Referral reward:** a student who brings a friend gets $15 off their next lesson.

---

## 8. Risks and how to handle them

| Risk | What to do |
|---|---|
| Last-minute cancellations | Payment up front plus the 24 h policy |
| Empty group class | Run the group only with 3+ paid seats. Otherwise move the booked people to the next start date, or offer each a private lesson credit of the same value |
| Burnout (teaching eats painting time) | Block 2 full painting days a week in your calendar. Your own art is the brand |
| Room booking falls through | Keep one backup (café or library room) and a "we move online" plan |
| Someone wants therapy, not lessons | Lessons are lessons. Be kind, and keep the 9-8-8 crisis line on your phone |

---

## 9. Your next 7 days

1. Read the website (`okart-lessons/index.html`) and correct the facts: bio, prices, available times.
2. Open Formspree and Stripe accounts and paste the links into `config.js`.
3. Decide where group classes happen: call one community centre about a Wednesday evening or Saturday morning room for January–February.
4. Get liability insurance quotes.
5. Publish the site (for example at okart.gallery/lessons) and add the link to your Instagram bio.
6. Post the launch post and the "3 ways to paint with me" post from the social media kit.
7. Message 10 people you know: "I'm starting adult painting lessons in Erin Mills. Would you or someone you know like to try one?"
