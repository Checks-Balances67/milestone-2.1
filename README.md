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

I checked the site’s main text and interactive color pairs using the WCAG relative-luminance formula. These are the contrast ratios:

- Dark ink `#17251e` on warm paper `#f5f7f2`: **14.05:1**
- Dark ink `#17251e` on white `#ffffff`: **15.60:1**
- Muted ink `#43534b` on warm paper `#f5f7f2`: **7.54:1**
- Muted ink `#43534b` on white `#ffffff`: **8.37:1**
- Dark evergreen `#104632` on warm paper `#f5f7f2`: **10.95:1**
- Dark evergreen `#104632` on white `#ffffff`: **12.15:1**
- Evergreen `#145c42` on white `#ffffff`: **7.83:1**
- White `#ffffff` on evergreen `#145c42`: **7.83:1**
- White `#ffffff` on dark evergreen `#104632`: **10.90:1**
- Error red `#a32121` on white `#ffffff`: **8.36:1**
- Error summary text `#721717` on pale red `#fff3f1`: **10.44:1**
- Focus outline `#8a4b08` on white `#ffffff`: **6.92:1**

All of these text and interface pairs meet WCAG AA. The normal-text pairs exceed 4.5:1, and the focus outline exceeds 3:1 for non-text contrast. The ratios were also checked with WebAIM's contrast calculations in mind, and the deployed pages were run through WAVE for additional accessibility validation.

## Run locally

Open `index.html` in a browser. Use the navigation to visit the Projects and About / Contact pages; the contact form performs client-side validation only.
