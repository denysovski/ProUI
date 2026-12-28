# Event dictionary

[Back to analytics](README.md)

Names follow GA4's recommended events where one exists (`generate_lead`), and short snake_case otherwise. Every
event also carries `device_type` (`mobile` under 768 px, `tablet` for touch screens under 1100 px, otherwise
`desktop`), `page` (file or path) and, where it applies, `section` (the id of the nearest `section[id]` or
`data-track-section`).

- `generate_lead`: Fires when: the form service answered OK to the form's request (fetch to Formspree, Getform, Web3Forms, `/api/contact`…), or a form marked `data-track-lead="submit"` passed browser validation · Parameters: `form_name`, `method`, `fill_seconds`, `section` · Key event: **yes**
- `form_start`: Fires when: first focus in any field of a form, once per form per page · Parameters: `form_name`, `first_field`, `section` · Key event: no
- `form_abandon`: Fires when: the visitor started the form and leaves the page (or hides the tab) without sending · Parameters: `form_name`, `last_field` · Key event: no
- `form_error`: Fires when: the form service answered with an error or the network failed · Parameters: `form_name`, `status` · Key event: no
- `click_phone`: Fires when: click or tap on a `tel:` link · Parameters: `phone`, `link_text`, `section` · Key event: **yes**
- `click_email`: Fires when: click on a `mailto:` link · Parameters: `link_text`, `section` · Key event: optional
- `click_map`: Fires when: link to Google Maps or Mapy.cz · Parameters: `link_url`, `section` · Key event: optional
- `click_social`: Fires when: LinkedIn, Instagram or Facebook link · Parameters: `network`, `section` · Key event: no
- `cta_click`: Fires when: link to the contact or booking page, or a link marked `data-track-cta` · Parameters: `link_text`, `cta_target`, `section` · Key event: no
- `section_time`: Fires when: when the page is hidden or left: one event per section seen for at least 2 s · Parameters: `section`, `seconds`, `engagement_time_msec` · Key event: no
- `scroll_depth`: Fires when: 25, 50, 75 and 100 % of the page, once each · Parameters: `percent` · Key event: no

## Why these definitions

- **A lead is a confirmed send, not a click on Send.** Clicking a button with an empty required field, or a request
  that fails, is not a lead. The kit wraps `fetch` and counts only an OK response.
- **Calls are taps on mobile.** On a phone a tap on `tel:` opens the dialler with the number; that is as close to
  a call count as a website can get without a call-tracking number. On desktop the same click usually means the
  number was copied, so compare the two separately.
- **Section time counts only real reading.** A section counts while it fills at least 40 % of the window (or 60 %
  of it is visible) and the tab is in front. Scrolling past does not count; a background tab does not count.
- **Abandons name the last field**, so a drop at "phone" says the phone field scares people off.

## Adding an event

```js
window.prouiTrack('download_price_list', { file: 'cenik.pdf', section: 'pricing' });
```

Use snake_case, keep parameter values short (GA4 cuts at 100 characters) and never put personal data in them.
Register new parameters as custom definitions in GA4 (see [REPORTS.md](REPORTS.md)).
