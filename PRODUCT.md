# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primarily Harsh himself: this is a personal home on the web, not a job-hunting funnel. Secondary visitors are whoever follows a link to it (colleagues, peers, the occasional recruiter or client) wanting to know who Harsh is and what he has made. The site states he is not looking for opportunities.

## Product Purpose
A single-page personal site for Harsh Patel, a full-stack developer currently a Solutions Architect at Psyncopate Technologies (with the firm since Feb 2025). It records who he is, where he has worked, what he studied, and what he has built, and leaves an open door by email. Success: a visitor leaves with a clear, specific picture of Harsh and his work, and the site feels like his own rather than a template.

## Positioning
Harsh's own trajectory: high-school fascination with ethical hackers → B.Tech ICT at Ahmedabad University → industry work (Quicko, Shift-Redbrick) → Master of Applied Computer Science at Dalhousie → Solutions Architect at Psyncopate (Kafka event streaming, TIBCO-to-microservices migration). Eleven personal/academic projects spanning web, serverless, Flutter, ML, a Java platformer and a C minesweeper. Plays video games for fun.

## Capabilities and Constraints
- Stack: Gatsby 4, React 18, Tailwind 3. Single route (`src/pages/index.js`). Content lives in `src/assets/details.json`; components read from it.
- Sections: hero, about, work (4 roles), education (2 degrees), projects (11), contact, footer.
- Resume is an external Google Drive link. Contact is a mailto.
- Google Tag Manager is configured for production.
- The user allowed keeping "what feels relevant": content and structure may be edited where it serves the site, but facts (roles, dates, degrees, projects, links) must not be invented or changed.

## Brand Commitments
None binding. The incumbent navy/teal look is not a commitment; the user asked for a bold, distinct identity.

## Evidence on Hand
- Portraits: `src/assets/me_web_4.jpeg` (current), `me_web.JPG`, `me_web_2.jpg`, `me_web_3.jpg`.
- University logos: `src/assets/AUlogo.jpg`, `src/assets/Dallogo.png`.
- Social links: GitHub, LinkedIn, Instagram, Twitter (URLs in components).
- Project repos and live deployments in `details.json`.
- No testimonials, metrics, or press. Do not fabricate any.

## Product Principles
1. It's a person, not a pitch: write and present like a home, not a sales page.
2. Specific over generic: real projects, real dates, real stacks; nothing a template would say.
3. Everything should be reachable in one scroll; depth lives one click away (repos, deployments, resume).
4. Make it unmistakably Harsh's: a point of view and a little play, since he builds things for fun.

## Accessibility & Inclusion
No product-specific requirement established; meet WCAG AA contrast, keyboard access, and reduced-motion support.
