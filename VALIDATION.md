# Validation and verification record

**Project:** AI in Education — Antony Jules  
**Checked:** December 1, 2026

## W3C HTML and CSS validation

The final HTML files were submitted directly to the W3C Nu HTML Checker. The final stylesheet was uploaded to the W3C CSS Validation Service using its CSS3 profile. The responses below are saved in `validation/`.

| File | Errors | Warnings | Other messages | Result |
| --- | ---: | ---: | ---: | --- |
| `index.html` | 0 | 0 | 0 | Pass |
| `learning-uses.html` | 0 | 0 | 0 | Pass |
| `study-guide.html` | 0 | 0 | 0 | Pass |
| `responsible-ai.html` | 0 | 0 | 0 | Pass |
| `feedback.html` | 0 | 0 | 0 | Pass |
| `sitemap.html` | 0 | 0 | 0 | Pass |
| `styles/main.css` | 0 | 0 | 0 | Pass |

The HTML responses identify Nu version 26.11.28. SHA-256 checksums identify the tested HTML and CSS bytes. Revalidate any file you edit afterward.

## Local browser checks

Chromium loaded the website over a local HTTP server, with no missing local resources or JavaScript exceptions during the checks. The final files were tested at **320, 375, 768 and 1280 CSS pixels**.

| Check | Result |
| --- | --- |
| All six pages at all four widths (24 page/viewport combinations) | Pass: no page-wide horizontal overflow |
| Six distinct content images | Pass: loaded successfully with descriptive alternative text |
| Main/footer navigation | Pass: all six pages reachable, including Site Map |
| Home links and one main heading on every page | Pass |
| Explicit background color on every page | Pass |
| Empty form | Pass: three inline errors, focus moves to the first invalid control |
| Valid feedback | Pass: preview displays the chosen page, rating and exact comment text |
| User text safety | Pass: markup-like input displays as text, not executable markup |
| Edit and reset behavior | Pass: stale preview hides; reset clears inputs and errors |
| Preview submission | Pass: stays on the page and does not add form values to the URL |
| Local MP4 | Pass: H.264, 1280 × 720, approximately 60 seconds; playback advances |
| English captions | Pass: one track with six timed cues |
| Expandable example prompts | Pass |
| Keyboard skip link | Pass: Tab finds the link; Enter moves focus to main content |
| JavaScript disabled | Pass: navigation works; preview is disabled with an email alternative |
| Internal file references and fragment IDs | Pass: referenced local files and anchors exist |

Desktop and mobile screenshots of Home, Learning Uses, Study Guide and Feedback were inspected during development. The video poster was also visually inspected. These internal screenshots are not required to run the site and are not included in the package.

## Limits and remaining checks

- Ocelot publication and GitHub publication have **not** been completed or verified here.
- Test the uploaded site on the actual Ocelot address, including media playback, captions and file permissions.
- Test in your own Edge/Chrome browser and, if available, Safari/Firefox. Automated checks here used Chromium, not every browser.
- Manually check your browser at 200% zoom and test keyboard use on your own computer. The recorded automated checks use viewport sizes rather than browser zoom.
- The five-person usability evaluation proposed in the wireframe remains to be conducted. No user-satisfaction scores are claimed.
- Validation establishes syntax conformance, not a guaranteed grade. Review content, authorship rules and the final submission requirements with the rubric.
