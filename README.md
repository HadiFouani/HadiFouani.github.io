# Hadi Fouani — Portfolio

Personal portfolio for AI, machine learning, and computer science, hosted on GitHub Pages.

## Project structure

```text
index.html     Content, projects, research interests, readings, and navigation
style.css      Responsive layout, dark/light themes, and animations
script.js      Appearance, project filters, scroll/click motion, and navigation
assets/        Per aspera ad astra logo/favicon and future images (see assets/README.md)
```

Open `index.html` in a browser to preview locally. No build or dependencies required.

The design combines midnight-blue surfaces, electric iris and teal accents,
a paired study track, three grouped interests, a compact career timeline, and generous
typography in the overview. Every page load starts with the system appearance.
Each theme uses eight base UI colors: page, surface, text, secondary text, border,
iris, teal, and selected surface. The sidebar reuses the page color; hover surfaces
reuse the selected surface; buttons use iris; decorative strokes use secondary text.
Shadows, gradients, and glows derive from these colors rather than adding new hues.
Institution colors and all logo assets are independent of this palette cleanup.
The study track includes engineering degrees at Télécom Paris and USJ, plus M2/MPRI
at IP Paris. The career timeline shows the internship start years: 2023, 2026, 2026.
The sun, moon, and monitor buttons select Light, Dark, and System for the current
visit. Reloading returns to System, following the visitor's operating system colors.

Edit content in `index.html`, theme tokens at the top of `style.css`, and interactions
in `script.js`. Navigation follows scrolling. The layout adapts to a compact top
navigation on mobile and respects reduced-motion preferences.
The sidebar arrow switches between the full sidebar and an icon rail on desktop;
both desktop and mobile navigation start collapsed on each visit. On mobile the arrow
hides or shows the navigation rows. All three projects are shown without filters; native
expandable details work without JavaScript. Scroll reveals,
reading progress, click ripples, and hover responses are progressive enhancements.
The page uses one viewport-wide ambient gradient behind the content, avoiding seams
at the content gutters. The overview has an animated name gradient and staggered
entrance motion. Experience and project cards have subtle gradient edges, pointer
lighting, and a one-degree tilt on precise hover devices. Pointer motion resets on
touch/drag, pointer leave, loss of focus, and changes to input or motion preferences.
Reduced motion disables visual animation and tilt. Logo assets retain their existing
shapes and colors; CSS-masked company wordmarks follow the new theme tokens.

## Edit education and courses

The `#about` section has one `.education-entry` per program, with dates, degree,
institution, a brief summary, and an official program link. Summaries are paraphrased
from the linked program descriptions. The previous personal introduction and badges
have been removed from this section.

MPRI and Télécom Paris have a native `<details class="course-disclosure">` for Courses. Add a
`<li><span>Course name</span></li>` inside its `.course-list`; an optional
`<a class="course-project-link" href="#project-id">Project name</a>` can follow the
course name within that same list item.

MPRI's Solving optimisation problems with search heuristics links to `#project-evolutionary`.
MPRI also lists Reinforcement learning
as an external course from the IASD – PSL Master's degree, linking to its official
website using `.course-program-link`.
Télécom Paris's Research and Innovation Project links to `#project-meme-understanding`.
Following these links reveals the destination if a project filter has hidden it.
The MPRI list includes ten program courses and the external Reinforcement learning
course. Four courses link to their associated papers on arXiv: approximation
algorithms (bootstrapping in circuits), foundations of network models (stochastic
shortest paths), parameterized algorithms and complexity (undirected Hamiltonicity),
and probability and algorithmic applications (the Johnson-Lindenstrauss lemma).
These `.course-paper-link` links point to the papers, rather than presentation files.
USJ has no Courses dropdown.

The approved "Per aspera ad astra" logo is used for both the brand and browser favicon.
`assets/logo-astra-dark.svg` uses off-white (#f0f3f8) and mint (#9de4cf).
`assets/logo-astra-light.svg` uses navy (#172334) and deep teal (#216e60).
Both are transparent, self-contained SVGs using the original PNG silhouette as an
alpha mask to preserve its exact shape. `applyTheme()` switches both the brand and
favicon, including when the system preference changes in System mode.
The winding ascent and star symbolize perseverance and aspiration. Hover over
the brand for the motto.
Navigation uses matching SVG line icons with centered labels between icons and numbers.
The contact section links only to LinkedIn; GitHub remains a code link in the sidebar.
No email address or phone number is embedded
in the page. The supplied CV was used for content, not copied to public assets.

## Content awaiting personal details

- Meme understanding: ongoing; its card remains a brief in-progress entry.
- Devoteam/LEXIA: AI Researcher Intern in the RESEARCH team, Future of Work axis.
- Research interests: refine the current directions and questions to match your priorities.
- Background: confirm current degree and employment status before changing the dates.

## Edit readings

The Readings section is `id="research"` in `index.html`. Interests are consolidated
in the overview under Algorithms & optimization, Probability & statistics, and
Machine learning & AI.
The legacy `#readings` anchor still leads here. Books and research articles each
have an independently collapsible heading, collapsed by default. These native
disclosures also work without JavaScript and keep their state when filters change.
Each `.reading-entry` has a linked title, a
`data-reading-kind` (`book` or `article`), and space-separated `data-reading-topics`.
Copy an entry in the appropriate `.reading-group` to add a reading. Topic keys
match the `data-reading-topic` filter buttons. A reading can have multiple topics.
Use the same keys on its tag buttons.

Topic and format filters combine. Clicking a tag on a reading selects that topic;
Clear filters restores everything. Without JavaScript, the full library remains
available through the native Books and Research articles disclosures.
No author names or dates are displayed.
The library includes the 40 entries supplied in the spreadsheet and the DeBERTaV3
article: 21 books and 20 research articles.

## Project details

The meme-understanding card follows the same collapsed disclosure layout, with
contributions, evaluation findings, method tags, and a GitHub repository link.
Its concise, model-agnostic description follows the supplied project README.
Initial development results and the separate validation holdout are distinguished;
additional model comparisons are planned. All three project cards share the same
color treatment.

The evolutionary optimisation card uses the same contribution/findings layout as
the experience disclosures. All projects use a stacked layout with a stable width.
The summary stays at the top; a separate bottom collapse button is spaced away from
resource links. Escape also closes an open project. Course links open the linked project. Its
presentation is available at `assets/presentations/evolutionary-optimisation-slides.pdf`.
The benchmark setup, heuristic observations, and PPO implementation follow the
supplied slides. No performance gain is claimed for the learned controller.
The ESIB–USJ face-recognition card uses the same layout, separating personal
contributions from the team's attendance system. Its original project report is
`assets/reports/usj-face-recognition-report.pdf`, alongside a link to the related
Springer chapter. Classroom findings are stated without treating the library's
published benchmark accuracy as a measured project result.

## Experience carousel

Section 03 contains three internship slides: Devoteam, Inria, and Africell Group.
Click a company card to replace the logo with its details; click again to restore
the company mark. No visible toggle labels are shown. The native disclosure also works
with Enter/Space and without JavaScript; Escape closes an open disclosure when
JavaScript is enabled. Edit each `.experience-detail-copy` in `index.html` to expand
the descriptions. Africell covers mobile-network KPI analysis, performance
optimisation, and coverage/capacity evaluation, based on the supplied description.
No numerical results or named software tools have been added to that card.
The Devoteam disclosure covers the ongoing LexIA research: GraphRAG-based regulatory
auditing, AI agent evaluation, and adaptive audit planning. Its contributions and
results follow the supplied experience notes. It contains no attachments or resource
links, and its controlled evaluation is not presented as a general performance gain.
The Inria disclosure includes its research objective, contributions, results, method
tags, GitHub repository, and the original internship report at
`assets/reports/inria-cell-regulation-report.pdf`. Update the PDF and card together
when revising the public report. Its convergence statement is for fixed finite time
horizons under the model assumptions; it is not a long-time switching guarantee.
Native horizontal scrolling supports
trackpad and touch gestures, with scroll snapping, dots, and previous/next buttons.
Focus the carousel for Left/Right and Home/End keys. Reduced-motion preferences
disable animated navigation. No autoplay or play button is used. Company wordmarks
follow the active theme using CSS masks; sources are listed in `assets/README.md`.

## Beyond research

`beyond-research.html` is an empty page using the same sidebar, theme controls,
stylesheet, and script as the portfolio. It is linked only from the sidebar as
item 07, after Contact (06). Add future content inside its main section.

## CV placement

The sidebar footer has a plain CV dropdown above the GitHub link, with English
and French options on both pages. LinkedIn is shown only in Contact.
Both are disabled until the intended PDFs are supplied.
Save them as `assets/Hadi-Fouani-CV-EN.pdf` and `assets/Hadi-Fouani-CV-FR.pdf`.
Replace each disabled `.cv-option` button with an anchor pointing to its PDF, keeping
the language label and using `target="_blank"`, `rel="noopener noreferrer"`,
`type="application/pdf"`, and the appropriate `hreflang`. Remove the unavailable
screen-reader text once enabled. The languages appear inline without a surrounding
card. The dropdown supports keyboard navigation and Escape to close.
