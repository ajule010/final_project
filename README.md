<h1 align="center">AI in Education</h1>

<p align="center">A practical guide to using AI thoughtfully while studying.</p>

<p align="center"><strong>Antony Jules</strong> · COP 3835 · December 2026</p>

<p align="center">
  <a href="#about">About</a> ·
  <a href="#pages">Pages</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#checks">Checks</a> ·
  <a href="#contact">Contact</a>
</p>

<p align="center">
  <img src="images/learning-desk.png" alt="A study desk with a laptop and a notebook reminding the student to try, question and verify." width="640">
</p>

## About

AI in Education is my final project for COP 3835. It is a six-page website for college students who want to understand how AI can fit into their study habits.

My goal is to give students a clear place to start: explore a few learning uses, try a study routine, and learn what to check before relying on an answer. The content covers explanations, practice questions, writing feedback, accuracy, privacy, and course rules.

## Pages

| Page | What you will find |
| --- | --- |
| [Home](index.html) | An introduction to the topic and links to the main sections. |
| [Learning Uses](learning-uses.html) | Three illustrated examples, sample prompts, and a table comparing uses and limitations. |
| [Study Guide](study-guide.html) | A four-step routine, a worked example, and a short video with captions and a transcript. |
| [Responsible AI](responsible-ai.html) | A checklist for checking information, protecting privacy, and following course policies. |
| [Feedback](feedback.html) | A form for previewing feedback and an email link for questions or suggestions. |
| [Site Map](sitemap.html) | Links to every page and shortcuts to sections of the study guide. |

## Design

The site uses a light background, dark green text, and simple illustrations. Headings, spacing, and navigation stay consistent across all six pages.

- Navigation stays visible on smaller screens, and every page links back to Home.
- Cards stack vertically on phones. Images and video resize with the page.
- The comparison table scrolls within its own area when space is limited.
- Keyboard users have a skip link and visible focus indicators.
- Images have descriptive text, and the video includes captions and a written transcript.

## Run locally

1. Download or clone the project and open the `final_project` folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.
3. Use the navigation links to explore the site.

If you have Python installed, you can also open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Using a local server allows the video captions to load reliably.

## Project files

The pages use HTML for content, a shared CSS file for layout and appearance, and a small JavaScript file for the feedback form.

| Location | Contents |
| --- | --- |
| `styles/main.css` | Colors, typography, page layouts, and mobile adjustments. |
| `scripts/feedback.js` | Required-field checks and the feedback preview. |
| `images/` | Six educational illustrations and the site icon. |
| `images/source/` | Editable versions of the illustrations. |
| `media/` | The study video, its poster image, and English captions. |
| `validation/` | HTML/CSS validation results and browser-check records. |

## Feedback and video

The feedback form asks for a page, a usefulness rating, and a comment. It checks the required fields and displays a preview. Entries are not sent or saved; the email link is the contact option.

The Study Guide includes a one-minute silent video with on-screen instructions. Visitors can play it at their own pace, turn on English captions, or read the transcript below it.

## Checks

All six HTML pages and the shared stylesheet passed W3C validation with no errors or warnings. The layouts were checked in Chromium at widths of **320, 375, 768, and 1280 pixels**.

Navigation, image loading, video playback, captions, keyboard access to the main content, and the feedback form were also checked. Details are in [VALIDATION.md](VALIDATION.md).

## References

The following resources informed the website's content. Links also appear beside the relevant sections.

- [Cornell — Ethical AI for Teaching and Learning](https://teaching.cornell.edu/generative-artificial-intelligence/ethical-ai-teaching-and-learning)
- [Penn State — Considerations for Using Generative AI for Learning (PDF)](https://www.schreyerinstitute.psu.edu/pdf/For_Students-_Considerations_for_Using_Generative_AI_for_Learning.pdf)
- [UNESCO — Guidance for Generative AI in Education and Research](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research)

## Contact

**Antony Jules**  
[ajule010@fiu.edu](mailto:ajule010@fiu.edu)
