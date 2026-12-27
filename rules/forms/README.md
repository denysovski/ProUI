<img src="cover.jpg" alt="Forms and Checkout Rulebook: Forms people can finish: fields, labels, validation, errors and checkout." width="100%">

[All rulebooks](../README.md) · Prefix `FO` · Interaction · 14 rules

**Forms people can finish: fields, labels, validation, errors and checkout.**

```text
Apply the Forms and Checkout Rulebook (FO) to this page.
Review this page against FO-01 to FO-06.
Why does FO-01 matter here?
```

## Do · 11

What a finished, professional site does.

- `FO-01` **One column.** Forms run in a single column, in the order people think about the information. Short related fields (city and postcode) may share a row.
- `FO-02` **A label above every field, always visible.** Every field has a visible label above it that stays while the person types. A placeholder is an example, never the label: it disappears with the first letter and is too pale to read.
- `FO-03` **Mark both required and optional.** Mark required fields and optional ones explicitly, so nobody has to guess.
- `FO-04` **Autocomplete and the right keyboard.** `autocomplete` tokens (name, email, tel, street-address, postal-code, cc-number) and `inputmode` on every field, so browsers fill them in and phones show the right keyboard. `type="email"` and `tel` where they fit, `number` only for real numbers. The arrows, calendar and colour picker are your own (`IX-33`).
- `FO-06` **Error summary on long forms.** After a failed submit of a long form, list all errors at the top with links to each field, and move focus there.
- `FO-07` **Nothing typed is ever cleared.** A failed submit, a timeout or a sign-out keeps every value, including payment fields where allowed (`ST-08`, `IN-08`). No Reset button.
- `FO-08` **Guest checkout first.** Shops let people buy as a guest as the most prominent option and offer an account after the order. Never require an account to buy, book or download something.
- `FO-10` **Named steps in multi-step forms.** Multi-step forms show the steps by name ("Delivery", "Payment") with the current one marked. No step numbers (`SL-17`).
- `FO-11` **Show password option.** Password fields have a show/hide toggle and accept paste and password managers.
- `FO-12` **Address lookup where it helps.** Offer address autocomplete or postcode lookup, with manual entry always possible.
- `FO-19` **No contact form, one question at a time.** <sub>HARD RULE</sub> The classic form with name, email, phone, company and message is not built. The visitor answers one simple question at a time: first a tap ("What do you need help with?", about five choices such as New project, Problem, Billing, Partnership, Something else), then at most one more tap or one line, and last a single field for the way back, a phone number or an email, whichever they prefer. Three steps, under twenty seconds. The answer goes at once to the place where the owner replies fastest (WhatsApp, email, CRM) with the topic in the subject. Beside it a phone number and an email as plain links for people who hate steps. No company, no budget, no CAPTCHA (`FO-17`). Pattern: [blueprints/conversational-contact.md](../../blueprints/conversational-contact.md).

## Don't · 3

What never ships.

- `FO-14` **Asking for what is not needed.** No title, gender, birth date, company, job title, budget or phone unless the task truly needs it now. Show the value first.
- `FO-16` **Splitting simple fields.** Do not split names, phone numbers or dates into several boxes unless the format really requires it.
- `FO-17` **CAPTCHA by default.** No puzzle for every visitor. Use invisible protection (honeypot, time check, rate limits) and show a challenge only on suspicious traffic (`SEC-08`).

## Kept in one place

These numbers said the same as another rule. They still work in prompts and lead to the rule that holds now; check it together with this rulebook.

- `FO-05` → `ST-09` Form validation
- `FO-09` → `CM-09` Shipping and returns said early
- `FO-13` → `FO-02` A label above every field, always visible
- `FO-15` → `FO-08` Guest checkout first
- `FO-18` → `FO-07` Nothing typed is ever cleared
- `FO-20` → `IN-23` Double submits

## How to check

- Fill every form with the keyboard and with browser autofill.
- Submit with errors: values kept, messages next to fields, focus moves to the first error.

## Sources

- [Baymard: Checkout usability](https://baymard.com/research/checkout-usability)
- [GOV.UK Design System: Patterns](https://design-system.service.gov.uk/patterns/)
- [HTML autocomplete tokens (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete)

---

Previous: [Components and Interaction Rulebook](../components/README.md) · Next: [States Rulebook](../states/README.md)

<sub>Generated from `rulebook.json` by `scripts/build-rulebooks.mjs`. To change a rule, edit the JSON and run the script.</sub>
