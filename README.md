# Notes on Building Things.

**A personal portfolio by Sanya Srivastava.**

> Building is getting easier. Being original isn't.
>
> I like to think differently. Then build accordingly.

A personal collection of engineering projects, experiments and ideas, exploring the intersection of artificial intelligence, software engineering and creativity.

## About

I'm an Information Technology undergraduate at Manipal Institute of Technology, Bengaluru (2024–2028), interested in intelligent systems, backend engineering, software reliability and mathematical optimization.

This portfolio documents what I build, the problems I explore and the engineering decisions behind my projects.

## Design Philosophy

The portfolio draws inspiration from Swiss editorial design, vintage scientific publications and independent research journals.

Rather than conventional project cards, each project is presented as an individually designed publication cover, with its own geometric artwork and dedicated technical case study.

The visual identity combines classical serif typography, a monochromatic interface, print-red accents and technical illustrations.

## Features

- Cinematic, scroll-driven opening sequence.
- Animated handwritten editorial corrections.
- Individually designed project publication covers.
- Interactive book-cover shuffle animation.
- Dedicated technical project case studies.
- Architecture diagrams and engineering breakdowns.
- Project metrics and conditional screenshot galleries.
- Professional experience and education.
- Responsive editorial layouts.
- WCAG-informed keyboard, contrast and reduced-motion support.
- Automated axe-core and Playwright accessibility regression checks.

## Selected Projects

| Project | Focus |
|---|---|
| PaySure | Payment reliability, backend engineering and fault tolerance |
| Cable Ring | Graph algorithms and mathematical optimization |
| Opportunity IQ | Agentic AI, retrieval and automated job evaluation |
| GAIL Internship | Enterprise automation and PC logistics optimization |

The portfolio is continuously evolving as these projects develop. Experimental and ongoing features are distinguished from completed implementations.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- SVG illustrations
- Vercel

## Getting Started

Clone the repository:

```bash
git clone https://github.com/sanyaa06/portfolio.git
cd portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run code checks:

```bash
npm run lint
```

Run the automated accessibility suite against an optimized local build:

```bash
npx playwright install chromium
npm run build
npm run test:a11y
```

## Accessibility Engineering

The accessibility pass preserves the portfolio's editorial identity and animated introduction while improving how the experience works with keyboards, assistive technology and reduced-motion preferences.

### Issues and root causes

- Small red text on the dark About section used the white-background accent colour, which did not meet the 4.5:1 normal-text contrast target.
- A project-cover prompt combined the accent red with reduced opacity, lowering its computed contrast.
- The animated introduction used heading elements before the page's primary heading, creating an illogical outline.
- The home view initially faded its entire subtree from transparent. Besides delaying meaningful paint, the temporary compositing produced contrast failures during the transition.
- The page lacked a skip link, and the CV dialog closed with Escape but did not trap or restore focus.
- The mobile-menu button exposed its expanded state but did not identify the controlled navigation element.

### Implemented fixes

- Retained the signature `#D52232` red on white, where its calculated contrast is 5.12:1, and introduced `#FF5964` for small text on the charcoal section, where it is 6.12:1 against `#121212`.
- Removed the opacity reduction from visible red project-caption text.
- Kept the introduction as narrative text and reserved the single `h1` for the primary portfolio heading, followed by section `h2` and content `h3` elements.
- Removed the initial whole-page opacity transition while preserving the opening sequence and route transitions.
- Added a keyboard-visible skip link, an explicitly focusable main landmark, mobile-menu relationships, and CV-dialog focus containment/restoration.
- Preserved the static introduction shown when `prefers-reduced-motion: reduce` is active and kept decorative scratch marks hidden from assistive technology.

These changes address aspects of WCAG 2.2 criteria 1.3.1 (Info and Relationships), 1.4.3 (Contrast Minimum), 2.1.1 (Keyboard), 2.4.1 (Bypass Blocks), 2.4.3 (Focus Order), 2.4.7 (Focus Visible), 2.4.11 (Focus Not Obscured), 2.5.3 (Label in Name), and 4.1.2 (Name, Role, Value).

### Automated verification

The Playwright suite runs axe-core WCAG A/AA checks in desktop and mobile Chromium and verifies:

- a single primary heading and functional skip link;
- reduced-motion static content;
- absence of horizontal overflow;
- keyboard-operated mobile navigation;
- CV-dialog Escape handling and focus restoration.

On 13 December 2026, the local optimized build completed with no TypeScript errors and the suite reported **11 passed, 1 intentionally skipped, 0 failed**. The skip is the mobile-navigation scenario in the desktop project, where that control is intentionally not rendered. GitHub Actions repeats the type check, production build and accessibility suite for pull requests and pushes to `main`.

### Lighthouse baseline and limitations

The documented pre-change production baseline was Performance 99, Accessibility 93, Best Practices 96 and SEO 100. No new production Lighthouse score is claimed here because this pass has not yet been deployed and audited under matching conditions.

Automated checks do not establish WCAG conformance. Manual VoiceOver testing, browser zoom at 200%, full keyboard review, animation review at all target widths, and a post-deployment Lighthouse audit remain required. The local in-app browser was unavailable during this pass, so no independent visual-regression result is claimed.

## Design System

| Element | Style |
|---|---|
| Background | Pure white |
| Typography | Classical editorial serif |
| Primary text | Near-black |
| Accent | Print red |
| Illustrations | Geometric and technical SVG artwork |
| Project presentation | Individual publication covers |

## Development Status

This portfolio is an ongoing personal project.

Future updates include additional technical case studies, project screenshots, interactive demonstrations, genuine engineering field notes and continued manual accessibility review.

## Connect

- GitHub: [sanyaa06](https://github.com/sanyaa06)
- LinkedIn: [Sanya Srivastava](https://www.linkedin.com/in/sanya-srivastava-005335387/)
- Email: [sanyasrivastava1@gmail.com](mailto:sanyasrivastava1@gmail.com)

Currently open to AI Engineering and Software Engineering internship opportunities.

---

*An independent collection. Continuously evolving.*

© 2026 Sanya Srivastava.
