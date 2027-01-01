# A settings page that answers the emails

[Blueprints](README.md) · [Ready page](../../code/recipes/app-kit/settings.html) · [Which part for which job](app-components.md) · [Legal and trust](legal-and-trust.md) · Rules: `DB-33` to `DB-35`, `SEC-56`, `SEC-57`, `PE-35`, `CP-23`

An app with accounts is not finished until people can look after their account alone. Every row that is missing here comes back as an email: "How do I change my address?", "Where is my receipt?", "Can you cancel it for me?". Somebody has to answer each of them, every time.

The fifteen things and their four groups come from a [short video by Mindset Affiliates](https://www.facebook.com/share/r/1CJxG41xFu/). How each one behaves is ours.

## Four groups

People look for a thing by what it is about, so there are four places and each has a plain name. More than that is a sign that settings hide decisions the app should have made.

**Profile: who I am**
- **Name:** changed in the row, Enter saves, Escape returns.
- **Email:** password first, then a link to the new address. The old one works until the link is opened, and the row says that it waits.
- **Password:** the old one, the new one, and "Log out my other devices", ticked.
- **Photo:** initials until there is one. Choose or drop a file, change it, remove it. Strip the place where it was taken (`legal-and-trust.md`).

**Preferences: how it behaves for me**
- **Notifications:** a switch for each kind and each way (email, phone), valid at once. Say which ones cannot be turned off and why: receipts, security.
- **Look:** light, dark and like my device, as small pictures of the app. The page changes the moment one is chosen.
- **Time zone:** taken from the device, shown with the time there now ("Prague, now 14:10"), so a wrong one is seen without opening it.

**Billing: what I pay**
- **Plan:** its name, the price, the next payment with a date. The card's last four digits and when it ends.
- **Receipts:** month, amount, a download in every row. Nobody writes to ask for an invoice.
- **Cancel plan:** beside "Change plan", not hidden in help. One question, then the same card says it is cancelled, until when it still works, and offers the way back.

**Account: my data and the way out**
- **Devices:** what, where and when for each, "Log out" in the row, "Log out everywhere else" under the list. This device is named, so nobody throws themselves out.
- **Download everything:** one file people can open. When it takes longer, say that the link comes by email.
- **Help:** the message field itself, not an address. Version, page and device go with it, and a line says so.
- **Version:** one row with "Copy".
- **Delete account:** last, in its own card, the only red word on the page.

A free app has no Billing. An app without accounts has only Preferences and Help. A group without a real row is left out, never filled.

## How a row behaves

- **The value is in the row.** "Email, mira@oldjob.example, Change". People check more often than they change.
- **Light things save themselves.** Switch, look, time zone: no Save button, a small "Saved" beside it. If the server says no, the switch goes back and says why.
- **Text has Save and Cancel** right in the row, and an Undo after it.
- **Heavy things ask for the password:** email, password, downloading the data, deleting the account (`SEC-56`).
- **The answer stands where the click was.** The row changes, not only a toast that is gone in five seconds.
- **The safe button never says only "Cancel"** in a window about cancelling. "Keep Pro" and "Cancel plan" cannot be mixed up (`CP-23`).

## The dangerous ones, on the server

The page only asks. These hold behind it:

- **New email:** nothing changes before the link in the new mailbox is opened. The old mailbox gets a message with a way to stop it. The link works once and for an hour (`SEC-22`).
- **New password:** every other session ends, a message goes out.
- **Log out everywhere:** the sessions and refresh tokens are ended on the server, not only removed from the list.
- **Sign-in with Google or a passkey:** there is no password to ask for, so let them confirm again with the same way they sign in.
- **Delete:** the subscription is ended at the payment provider first (`ST-21`), then a waiting time of some days with a way back, then the data goes everywhere (`PE-27`). Say what has to stay, such as invoices, and for how long.
- **Download:** made in the background for big accounts, the link belongs to the person, and expires.

## What the law and the stores ask

Check it for the country of the project, this is a start and not legal advice.

- **App Store:** an app where people can create an account must let them start deleting it inside the app. Sending them to an email or a phone is accepted only in strictly regulated fields ([Apple](https://developer.apple.com/support/offering-account-deletion-in-your-app)).
- **EU, online sales to consumers:** since 19 June 2026 a contract that can be withdrawn within 14 days needs its own button, "Withdraw from contract here" or words just as clear, and a second step that confirms it. It is another thing than cancelling a subscription later. Put it in Billing and in the order, for as long as the right lasts ([K&L Gates](https://www.klgates.com/New-EU-Withdrawal-Button-Requirement-Practical-Implications-and-Recommendations-for-US-and-Global-Online-Sellers-7-8-2026)).
- **GDPR:** people may see, take and delete their data. Buttons here answer most requests before they are written.
- **Cancelling** is as easy as buying (`PE-28`).

## Layout

- **Wide:** the four groups left, 200 px, one group right, at most 640 px wide. A row stretched over the whole screen tears the name from its button.
- **Phone:** the groups are a bar that stays under the top edge. With more than five, a list that opens each group as its own screen with a way back.
- **Every group has an address** (`/settings/billing`), so help, an email or a failed payment can link straight to it.
- **Settings are reached from the person's picture or name**, in the corner where the account is.
- From seven groups on, add search.

## The ready page

[settings.html](../../code/recipes/app-kit/settings.html) has all fifteen and everything in it works: editing in the row, the waiting email, password, photo by dropping, switches, three looks, all time zones with search, receipts, cancelling and coming back, devices, download, help, deleting. Light, dark, phone. Comments with `server` mark where real requests go.

## Prompt

```text
Build the settings of <app> from code/recipes/app-kit/settings.html and pages/blueprints/settings.md in ProUI.
Four groups: Profile (name, email, password, photo), Preferences (notifications, light and dark, time zone),
Billing (plan, receipts, cancel), Account (devices and log out everywhere, download my data, help, version, delete).
Leave out what <app> does not have. Every row shows its value now and answers in place.
Ask for the password again before the email, the password, the download and deleting.
The new email is valid after the link in it is opened, and the old one gets a message.
Write the server part too: ended sessions, subscription ended before deleting, 30 days to come back.
```

## Check it

- [ ] Each of these without writing to anybody: change the email, find the March receipt, cancel, log out a lost phone, take the data, leave
- [ ] A wrong password, a taken email, a link opened twice, no network during a switch
- [ ] Logged out elsewhere: the other browser really is out at the next click
- [ ] Cancelled, then deleted: the payment provider shows no active subscription
- [ ] A name of 60 characters, an email of 50, no photo, one device, no receipts
- [ ] With a keyboard only: after every change the focus is where it was
- [ ] The help message arrives with version, page and device
