# Contact page

> What a contact page needs for a company, a local business and a product, and how to lay it out. Visitors look for the label "Contact"; give it to them in the header and the footer.

[Blueprints](README.md) · [Footer](footer.md) · [Forms and Checkout Rulebook](../../rules/forms/README.md)

## Always

- Labelled **Contact** (or "Kontakt"), linked from the header and the footer, not hidden under About or Help.
- Contact details as real text, not images: phone as a `tel:` link, email as a `mailto:` link, the address copyable.
- What to expect: hours, response time ("We reply within one working day"), who answers.
- Company details where the law asks for them: legal name, registration number, VAT number, registered address (`PE-16`).
- `LocalBusiness` or `Organization` structured data with the same name, address and phone as the page (`SEO`).

## Layouts

### Local business (shop, clinic, restaurant, trades)

```text
| Heading: Contact and opening hours                              |
| Phone (large, tappable)   | Opening hours table                 |
| Email                     | Address + "Get directions" link      |
| Map (static image, links to the map app; loads after click)     |
| One question: what do you need? then phone or email              |
| Parking, transport, accessibility                               |
```

### Company with departments

```text
| Heading: How can we help?                                         |
| Route cards by need, not by org chart:                            |
|   Sales / new project   Support for customers   Press   Careers   |
|   each: who it is for, email or phone, response time, button      |
| Main switchboard number and general email                         |
| Locations: one card per office with address, phone, hours, map    |
| Company details (legal name, registration, VAT)                   |
```

Group contacts by what visitors need, because visitors do not know the internal structure. Always keep one
main number and email for anyone who does not fit a route.

### Product or SaaS

```text
| Talk to sales (two taps and a work email)       | Get support (help centre, chat, status) |
| Other: press, partnerships, security, billing                                         |
```

### Freelancer, studio, portfolio

Email first, availability ("Booking from March"), the one-question start with project types as the topics (New website,
Redesign, Branding, Other), social links.

## Instead of a form (`FO-19`)

No name, email, phone, company and message in one block. One question at a time:

```text
What do you need help with?      What is your main goal?      Where can we reach you?
┌─────────────┐ ┌──────────┐     ┌──────────────────────┐     ┌──────────────────────┐
│ New website │ │ Problem  │  →  │ One line, or skip    │  →  │ Phone or email       │  →  Máme to. Ozve se vám Jana.
└─────────────┘ └──────────┘     └──────────────────────┘     └──────────────────────┘
```

- About five large topics the business really gets, the last one "Something else". A tap moves on by itself.
- The second question is optional and changes with the topic ("What went wrong?" for a problem).
- One field for the way back; it accepts a phone number or an email.
- The message goes where the owner answers fastest (WhatsApp, email, CRM), topic in the subject, routed to the right person.
- No CAPTCHA by default; a honeypot and server-side checks first (`FO-17`, `code/security/attacks/abuse-and-cost.md`).
- After sending: who answers and when (`ST-10`). The privacy policy is linked beside the last button, no pre-ticked box.
- A plain phone number and email address stay on the page for anyone who would rather write directly (`PG-20`).

Markup, WhatsApp link and the longer version for studios: [conversational-contact.md](conversational-contact.md).

## Avoid

- A form as the only way to reach a company.
- Info@ addresses that nobody reads; test the form end to end before launch (`PE-18`).
- An embedded interactive map loading on page load: use a static image or load the map after a click (`PF-32`).
