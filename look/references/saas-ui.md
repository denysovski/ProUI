[References](README.md) · [App kit](../../code/recipes/app-kit/) · [Which part for which job](../../pages/blueprints/app-components.md)

# What Saas UI does well

[Saas UI](https://saas-ui.dev/docs/components/overview) is a set of React components for web apps by Eelco Wiersma (MIT), built on Chakra UI. Read in December 2026 from its documentation and source. This page keeps the decisions; the [app kit](../../code/recipes/app-kit/) shows them in plain CSS and JavaScript, written new.

## Two seeds make the whole theme

The strongest idea. A designer gives one grey and one accent; everything else is calculated in OKLCH, so contrast stays right whatever the brand colour is.

- **Base** is a grey with a little colour in it (chroma 0.012). Backgrounds take a fifth of that chroma, text a third.
- **Light:** page 98.5 % lightness, panels 99.5 %, text 18 %, second text 42 %, quiet text 52 %. **Dark:** 14, 17, 94, 72 and 60 %.
- **Lines, hover and pressed are the text colour with transparency:** 10 % for a line, 5 % under the pointer, 8 % pressed (12, 7 and 11 % in the dark). They fit on every surface without a colour of their own.
- **The accent comes in seven strengths:** full for one button, a darker one for text, then 7, 11 and 18 % as fills, 32 % as a line, and the focus ring.
- **Success, warning and error are the accent with another hue.** That is why they look like one family.

## Tokens name a job

`bg.panel`, `fg.muted`, `border.subtle`, never `gray-200`. A component asks for "the background of a panel", so a dark theme or a new brand changes one file.

## The quiet button is the normal one

The default is a white button with a hairline. The filled one is asked for on purpose, once per screen. Then there is a tinted, an outlined, a bare and a glass one. An app where every button is filled has no main button.

## Small, even sizes

Controls of 24, 28, 32, 40 and 48 px. Corners by role: 6 on controls, 8 on panels, 4 on marks. Two thin shadows of 5 % black instead of one big one; in the dark a light hairline on the inside of the edge does the work of the shadow.

## Movement you hardly see

Menus in 50 ms, dialogs open in 200 and close in 100 (leaving is faster than coming), the sidebar in 400 with a slight overshoot. One curve for everything: `cubic-bezier(.24, 1, .4, 1)`.

## Parts worth knowing

- **App shell, sidebar, page, split page, aside:** the frame of nearly every app.
- **Filters as a sentence:** field, operator, value, each its own button, several values fold into "2 statuses".
- **Action bar** that appears when rows are selected.
- **Overlay manager:** a dialog is opened from code and gives an answer back, `if (await confirm(…))`. No open and closed state in every page.
- **Own the source.** From version 3 the components are copied into your project and you change them there. A library you cannot change ends in overrides.

## Take or leave

Take it when the project is React with Chakra and a team wants to start today: it is free, MIT, and the components are good. Leave it on a website with three controls, or when the project already has a design system. For the look alone, the app kit is lighter.
