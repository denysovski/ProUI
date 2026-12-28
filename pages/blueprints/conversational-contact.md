# Conversational contact

> A way to replace the "Contact us" button and the long form with a short, personal start of a conversation. The visitor answers one human question at a time, like the first minutes of an onboarding, and the business replies as a person.

[Blueprints](README.md) · [Contact](contact.md) · [Footers](footer.md) · [Forms Rulebook](../../rules/forms/README.md) · [Copy Rulebook](../../rules/copy/README.md)

Use it for services, studios, agencies, consultants, clinics and anything sold by conversation. A shop checkout or a support desk keeps its normal form (`FO`).

## Why

"Contact us" asks for effort and promises nothing: no answer time, no person, no next step. A form with six
empty boxes reads as paperwork. An onboarding feels like a fresh start: one question, one answer, someone is
listening. The same data arrives, with more context and fewer abandoned forms.

## Replace the words

- **Kontaktujte nás**: Personal (Czech first, adapt to the brand's voice): **Řekněte nám o svém plánu** · Why it works: asks about them, not about us
- **Odeslat**: Personal (Czech first, adapt to the brand's voice): **Pošlete nám první větu** / **Začněme** · Why it works: the first step, not a submission
- **Napište nám**: Personal (Czech first, adapt to the brand's voice): **Co máte v plánu?** · Why it works: an open question a person would ask
- **Objednat konzultaci**: Personal (Czech first, adapt to the brand's voice): **Zarezervujte si soukromý hovor** · Why it works: private, named, with a person
- **Zeptat se na nabídku**: Personal (Czech first, adapt to the brand's voice): **Jak to vidíte vy? Ozveme se do 24 hodin** · Why it works: a promise with a time
- **Poptávka**: Personal (Czech first, adapt to the brand's voice): **Co chcete změnit?** · Why it works: the outcome, not the process
- **Jméno, e-mail, zpráva**: Personal (Czech first, adapt to the brand's voice): **Jak vám máme říkat?** then **Kam vám odepíšeme?** · Why it works: one human question per step
- **Děkujeme za zprávu**: Personal (Czech first, adapt to the brand's voice): **Máme to. Odpoví vám Jana, nejpozději zítra do 12:00.** · Why it works: a real name and a real time (`CP-02`)

Rules for the words: a verb the visitor would say, a promise that is true, a named person when there is one
(`CP-01`, `CP-02`). No fake urgency, no invented names or response times (`PS`, `CP-14`).

## The shortest version: three taps (`FO-19`)

The default for every site. A long form asks for name, email, phone, company and a message; people start, lose interest and leave. Same website, same visitors, less friction (after a video on deleting contact forms, December 2026; the effect is the author's experience, so measure your own):

1. **What do you need help with?** About five large choices to tap: New website, Redesign, A problem, Billing, Something else.
2. **What matters most?** One more tap or one line. Skippable.
3. **Where can we reach you?** One field that takes a phone number or an email and recognises which one it got.

Then "Máme to. Ozve se vám Jana do zítřka do 12:00." and the message goes straight to where the owner answers fastest. To WhatsApp: `https://wa.me/420777123456?text=` + the encoded summary opens a prepared message that the visitor sends themselves; sending it for them needs a server and the WhatsApp Business API. Email or a CRM works the same way, with the topic in the subject.

```html
<form class="ask" data-draft="ask" action="/api/ask" method="post" aria-labelledby="ask-t">
  <fieldset data-step><legend id="ask-t">What do you need help with?</legend>
    <label><input type="radio" name="topic" value="New website" required> New website</label>
    <label><input type="radio" name="topic" value="Problem"> Something is broken</label>
    <label><input type="radio" name="topic" value="Billing"> Billing</label>
    <label><input type="radio" name="topic" value="Partnership"> Working together</label>
    <label><input type="radio" name="topic" value="Other"> Something else</label></fieldset>
  <fieldset data-step><legend>What is your main goal?</legend><input name="goal" maxlength="200" aria-label="Your goal, in one line"></fieldset>
  <fieldset data-step><legend>Where can we reach you?</legend><input name="reach" required autocomplete="email" aria-label="Phone or email"><button>Send</button></fieldset>
</form>
```

Without JavaScript all three questions stand under each other and the form still works. With it, one shows at a time (`motion/effects/fx/blur-slide/`), a tap moves on by itself, back keeps the answers, and the draft survives a reload ([REAL-LIFE](../../code/production/REAL-LIFE.md)).

## The longer version, for studios and bigger projects

1. **The plan.** One open question, one big text field, no label clutter: "Řekněte nám o svém plánu". A line
   under it says what happens next ("Přečte to člověk, ne robot.").
2. **A tap.** Two or three chips to place the request: what, when, how big. Skippable (`FO-03`).
3. **The name and the way back.** "Jak vám máme říkat?" and "Kam vám odepíšeme?" (email or phone, one
   field, the visitor chooses). `autocomplete` on (`FO-04`).
4. **The reply.** A confirmation that names who answers and when, and offers the second path: "Raději mluvit?
   Zarezervujte si soukromý hovor" (calendar link or the phone number).

Behaviour: one question per screen on a phone, all on one card on desktop; the progress is felt, not counted
(no "step 2 of 4" as decoration, `SL-17`); the answer is kept if the page reloads or the connection drops
(`IN`, `ST`); Enter moves on; the form still works without JavaScript and is read in order by a screen reader
(`AX`); a visible alternative to talking (email, phone) sits beside it.

## In the footer

The footer is where people go when the page did not convince them, so the personal question belongs there:

- Replace the "Contact us" column with **one sentence as the link**: "Máte plán? **Řekněte nám o něm.**"
  opening the first step inline or on the contact page.
- Beside it, a small line with a person and a time: "Pracovní dny 9–17, odpovídá Jana." Real data only
  (`PE-02`, hard rule on placeholder business info).
- Phone, email and the private-call link stay as plain links under it.

## Check

- The first sentence is a question about the visitor.
- A real person's name, or the team's honest name, and a true answer time.
- Every step can be skipped or answered in one line; nothing is required that is not needed to reply.
- Reduced motion keeps the same flow with no animation.
