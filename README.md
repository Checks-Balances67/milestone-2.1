# Milestone 2.1

A responsive three-page portfolio: **Home** (`index.html`), **Projects** (`projects.html`), and **About / Contact** (`about.html`). All pages share one stylesheet and navigation system.

## Accessibility improvements

- Added a document language, descriptive page titles and metadata, semantic landmarks, and a single main heading on each page.
- Added a skip-to-content link and a named navigation landmark so keyboard and assistive-technology users can move through the site efficiently.
- Added visible keyboard focus indicators, underlined links, and a reduced-motion preference to support different input and motion needs.
- Replaced the low-contrast dark gray page background with a warm light surface and dark text, and standardized text, headings, links, cards, and buttons on a high-contrast shared palette.
- Added a responsive layout and consistent heading hierarchy to make content easier to scan at different viewport sizes.
- Added explicit labels, autocomplete hints, required-field instructions, and a fieldset with a legend for the contact form's topic choices.
- Added associated inline error descriptions, `aria-invalid` states, an announced error summary with links to invalid controls, and a polite success status for form validation.
- Clarified that the contact form is a front-end demonstration and does not transmit or store messages.

## Visual design principles

- **Proximity:** I used consistent spacing and grouped headings, descriptions, and details inside each project card.
- **Similarity:** I repeated the same card borders, green accents, typography, and action-button treatment across all three pages.
- **Common region:** I placed related project content and the contact form in bounded white panels against the shared warm-neutral page background.
- **Consistent palette:** Every page uses evergreen (`#145c42`), dark ink (`#17251e`), muted ink (`#43534b`), warm paper (`#f5f7f2`), and white surfaces.

## Contrast and validation

The stylesheet uses dark text on light surfaces and white text on the dark-green button. These combinations are selected to meet WCAG AA contrast requirements for normal text; focus outlines and error indicators are also visually distinct. Please verify the final rendered combinations with the WebAIM Contrast Checker and run WAVE on all three deployed pages before submission, since this repository-editing environment cannot execute those external audit tools or inspect the deployed rendering.

## Run locally

Open `index.html` in a browser. Use the navigation to visit the Projects and About / Contact pages; the contact form performs client-side validation only.
