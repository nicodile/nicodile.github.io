# MARAMA Website — Implementation Plan

> Project type: small-business marketing website  
> Business: MARAMA — metalworking, welding and custom fabrication  
> Primary market: San Isidro and nearby areas, Buenos Aires, Argentina  
> Primary conversion: qualified enquiries through WhatsApp  
> Status: planning document; confirm unknown business details before publishing

## 1. Project brief

Build a fast, professional, mobile-first website for MARAMA, a local metalworking business serving residential and commercial customers.

MARAMA's name comes from **MA**ilen, **RA**miro and **MA**teo.

### Confirmed services

- Gates and railings
- Metal structures
- Stairs and handrails
- Welding repairs
- General repairs and maintenance
- Custom metalwork

### Confirmed business details

- Service area: San Isidro and nearby areas, Buenos Aires, Argentina.
- The business has photographs of previous work.
- A new logo/brand identity is required.
- Visual direction: industrial, dark and elegant.
- Target customers: both residential and commercial.

### Main business objective

Help potential customers understand what MARAMA does, see evidence of its work, and contact the business to request a quote.

The website must make the WhatsApp contact action obvious, especially on mobile.

## 2. Scope and non-goals

### In scope for version 1

- One-page responsive website.
- Spanish-language customer-facing content (Argentine Spanish; use natural voseo where appropriate).
- Custom MARAMA wordmark/logo treatment or simple original logo.
- Services overview.
- Project/photo gallery using the owner's real photographs.
- Short business introduction.
- Simple explanation of how to request a quote.
- Contact section with WhatsApp and any other verified contact details supplied by the owner.
- Local SEO basics.
- Deployment-ready static site.

### Explicitly out of scope for version 1

Do not add these unless the owner later requests them:

- Backend, database, authentication or admin dashboard.
- Python, PostgreSQL, Docker or server-side application.
- Online payments, booking or customer accounts.
- Complex quote calculator.
- CMS or database-driven portfolio.
- Analytics/tracking that collects personal data without an explicit decision.
- Made-up testimonials, years of experience, guarantees, certifications, prices, addresses or service claims.

A static website is sufficient. Do not introduce a framework or dependencies without a clear reason.

## 3. Brand and visual direction

### Brand positioning

MARAMA should feel like a capable, reliable local metalworking workshop: practical, precise, professional and approachable.

Suggested tagline (editable):
**"Trabajos en hierro y metal a medida."**

Suggested supporting phrase:
**"Fabricación, instalación y reparación para hogares y negocios."**

These are proposed copy, not verified claims. The owner should approve them.

### Visual system

Use an industrial, dark and elegant visual direction without cliché-heavy visuals.

Suggested palette:
- Charcoal: `#17191B` — primary dark background.
- Dark surface: `#222629` — cards and alternate sections.
- Industrial grey: `#777777` — secondary text and borders.
- Copper/orange: `#D58A36` — restrained accent and primary CTA.
- Off-white: `#F5F5F3` — light sections and readable text.

Suggested typography:
- Headings: Montserrat or a similar geometric sans-serif.
- Body: Inter or a highly legible sans-serif.
- Use no more than two font families.

Use generous spacing, strong hierarchy, clean grids and restrained motion. The owner's project photographs should be the main visual assets. Avoid generic stock photography once real photos are available.

### Logo direction

Create a simple, legible MARAMA wordmark. Explore a subtle geometric metal/fabrication motif only if it improves recognition at small sizes. Do not use a complicated illustration, sparks, flames, welding masks or generic clip-art. Deliver a usable text-based fallback if a vector logo is not practical.

Do not claim that a generated concept is an approved final logo. Keep the logo editable and easy to replace.

## 4. Information architecture and page sections

Build a single-page site with anchor navigation.

### 4.1 Header

- MARAMA logo/wordmark.
- Navigation links: Inicio, Servicios, Trabajos, Nosotros, Contacto.
- Primary CTA: "Consultar por WhatsApp".
- Mobile navigation must be keyboard accessible and usable without a mouse.
- Header may become sticky only if it does not obstruct content.

### 4.2 Hero

Purpose: communicate the business and its value within a few seconds.

Proposed copy:
- Eyebrow: "HERRERÍA · SOLDADURA · METALURGIA"
- Heading: "Trabajos en hierro y metal a medida."
- Supporting text: "Fabricación, instalación y reparación de soluciones metálicas para hogares y negocios."
- Primary CTA: "Solicitar presupuesto"
- Secondary CTA: "Ver trabajos"

Use one strong real project photograph as the hero image when suitable. If no suitable image has been selected yet, use a neutral placeholder block and clearly mark it for replacement. Never present a stock image as a MARAMA project.

### 4.3 Services

Present four customer-friendly categories. Map the confirmed services into them:

1. **Portones, rejas y cerramientos** — gates and railings.
2. **Estructuras metálicas** — metal structures.
3. **Escaleras y barandas** — stairs and handrails.
4. **Soldaduras, reparaciones y trabajos personalizados** — welding repairs, maintenance and custom metalwork.

Use concise descriptions. Do not promise materials, finishes, installation methods, response times or capabilities that have not been confirmed.

### 4.4 Portfolio / Trabajos realizados

This is a high-priority section because real photographs provide proof of workmanship.

- Use only photographs supplied or approved by the business owner.
- Organize images by project/category if the available number supports it.
- Use descriptive alt text based on what is actually visible.
- Preserve image aspect ratios; use consistent card dimensions without distorting photos.
- Add a lightweight accessible lightbox only if it improves the experience.
- Do not invent project names, locations, dates or descriptions.
- If a detail is unknown, use a neutral label such as "Trabajo realizado por MARAMA" only after owner approval.

Create a clear asset intake convention, for example:
`assets/images/projects/portones/`
`assets/images/projects/estructuras/`
`assets/images/projects/escaleras/`
`assets/images/projects/reparaciones/`

### 4.5 About / Nosotros

Introduce MARAMA as a metalworking business. Keep the copy concise and human.

Do not invent:
- Founding date.
- Years of experience.
- Number of completed jobs.
- Staff size.
- Certifications.
- Insurance or guarantees.
- Workshop address.

Use placeholders in the content checklist until the owner supplies approved facts.

### 4.6 How to request a quote

Explain a simple process, subject to owner confirmation:

1. Contact MARAMA through WhatsApp.
2. Describe the job and share photographs or measurements if available.
3. Coordinate any necessary visit or further details.
4. Receive a quote.

Do not state turnaround times or that visits are free unless confirmed.

### 4.7 Contact

- Prominent WhatsApp CTA.
- Optional phone number, email and social links only when supplied and verified.
- Service area: "San Isidro y alrededores" (confirmed).
- Do not publish a private home/workshop address unless the owner explicitly approves it.
- Include a short contact prompt.

WhatsApp links must use the international number format without spaces or punctuation in the URL. The actual phone number is currently unknown; use a clearly marked placeholder in development and do not deploy a fake number.

Suggested prefilled message:
"Hola, vi la página de MARAMA y quería consultar por un trabajo de herrería. ¿Les puedo enviar los detalles para solicitar un presupuesto?"

### 4.8 Footer

- MARAMA wordmark.
- Short service summary.
- Service area.
- Verified contact links.
- Copyright year generated appropriately or updated at release.

## 5. Technical approach

### Recommended stack

For version 1, use:
- HTML5 semantic markup.
- CSS3 (custom properties, Grid, Flexbox, responsive media queries).
- Vanilla JavaScript only for interactions that need it.
- Git and GitHub for version control.
- Vercel or Netlify for static hosting.

Do not use React, Next.js, a backend, a database or Docker for this simple site unless a concrete requirement emerges.

### Proposed project structure

```text
marama-website/
├── index.html
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── style.css
│   └── responsive.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── logo/
│   │   ├── projects/
│   │   └── general/
│   └── icons/
├── README.md
├── PLAN.md
├── AGENTS.md
└── .gitignore
```

The agent may adjust this structure if there is a clear, documented benefit. Avoid creating many tiny files without a reason.

### Implementation conventions

- Use semantic HTML (`header`, `nav`, `main`, `section`, `footer`).
- Keep CSS organized by design tokens, components and responsive behavior.
- Use descriptive class names.
- Keep JavaScript small and modular.
- Avoid inline styles and unnecessary dependencies.
- Use local assets where practical.
- Do not embed secrets, API keys or private credentials in source code.
- Never add a dependency just to solve a trivial problem.
- Add comments only where they clarify non-obvious decisions.

## 6. Responsive, accessibility and performance requirements

### Responsive behavior

Design mobile-first. Test at minimum:
- 360px wide mobile.
- 390px wide mobile.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.

No horizontal overflow. Buttons and navigation must work on touch screens.

### Accessibility

- Semantic heading hierarchy.
- Descriptive link text.
- Useful alt text for meaningful images; empty alt for decorative images.
- Visible keyboard focus.
- Sufficient color contrast.
- Keyboard-operable navigation, gallery and lightbox.
- Form controls (if any) have labels and clear errors.
- Respect `prefers-reduced-motion`.

### Performance

- Resize and compress photographs before shipping.
- Prefer modern image formats such as WebP or AVIF when supported by the workflow.
- Set image dimensions/aspect ratios to reduce layout shift.
- Lazy-load below-the-fold images.
- Do not lazy-load the main hero image if it is the Largest Contentful Paint candidate.
- Avoid large animation libraries and unnecessary scripts.
- Keep fonts and external requests limited.

## 7. SEO and local discovery

Implement basic on-page SEO:
- Spanish page title including MARAMA and the service/location naturally.
- Meta description that accurately describes the business.
- One clear H1.
- Descriptive section headings.
- Descriptive image filenames and alt text.
- Open Graph title, description and preview image when available.
- Favicon.
- Canonical URL only after the final domain is known.
- LocalBusiness structured data only when all required facts are verified. Never fabricate address, telephone, opening hours or coordinates.

Suggested title (review before release):
`MARAMA | Herrería, Soldadura y Trabajos a Medida en San Isidro`

Suggested description:
`Trabajos de herrería y metal a medida en San Isidro y alrededores. Portones, rejas, estructuras metálicas, escaleras, soldaduras y reparaciones.`

Do not promise first-page Google rankings. Consider creating or updating a Google Business Profile with the owner's consent and verified business information.

## 8. Delivery phases and checkpoints

Work in small phases. At the end of each phase, summarize files changed, checks performed, unresolved questions and the next smallest step.

### Phase 0 — Inspect and prepare

- Inspect the repository before changing anything.
- Identify existing files, tooling and conventions.
- Do not overwrite existing work without understanding it.
- Confirm whether the owner has supplied the logo, photos and contact number.
- Create a short `README.md` if one does not exist.

**Checkpoint:** repository structure and missing content documented.

### Phase 1 — Content and asset inventory

- List available photographs and their dimensions.
- Group photos by service/project type.
- Identify the strongest hero image.
- Create a content/asset checklist.
- Use placeholders for missing information.

**Checkpoint:** asset map and content gaps documented.

### Phase 2 — Design system and page skeleton

- Define CSS variables for colors, spacing, typography and radii.
- Create semantic HTML sections and anchor navigation.
- Establish desktop/mobile layout structure.
- Implement the MARAMA wordmark treatment.

**Checkpoint:** all sections exist and navigation works; styling may still be basic.

### Phase 3 — Visual implementation

- Implement hero and CTA.
- Implement services cards.
- Implement portfolio grid.
- Implement about, process and contact sections.
- Add responsive behavior and mobile navigation.

**Checkpoint:** complete responsive visual design using real assets where available.

### Phase 4 — Interaction and polish

- Implement WhatsApp links using the verified number.
- Implement gallery/lightbox only if useful.
- Add subtle transitions and reduced-motion support.
- Review keyboard behavior and accessibility.
- Optimize images and loading behavior.

**Checkpoint:** all interactions work and no placeholder contact links remain.

### Phase 5 — Quality assurance

Run available checks and inspect the site in a browser if a browser tool is available.

Minimum checks:
- No broken internal links.
- No console errors.
- No missing images.
- No horizontal overflow at required viewport sizes.
- All CTA links point to the correct destination.
- WhatsApp link opens the correct number and prefilled message.
- Keyboard navigation works.
- Images have appropriate alt text.
- Page title and meta description are present.
- No fabricated business claims or contact details.

If browser automation is not available, state that visual/browser testing remains to be performed; do not claim it passed.

**Checkpoint:** QA checklist completed with any remaining limitations disclosed.

### Phase 6 — Deployment handoff

- Confirm owner approval of copy, photos, logo and contact information.
- Confirm final domain and hosting account owner.
- Deploy only after the owner approves public content.
- Verify the deployed URL and test the live WhatsApp link.
- Document how to update photos, text and contact details.

**Checkpoint:** live website URL and maintenance instructions delivered.

## 9. Acceptance criteria

Version 1 is complete when:

- The site clearly identifies MARAMA and its services.
- It states the confirmed service area: San Isidro and nearby areas.
- It targets residential and commercial customers without excluding either.
- It uses the agreed industrial/dark/elegant design direction.
- It displays real, owner-approved project photos.
- It has a clear WhatsApp conversion path using the verified business number.
- It works on mobile, tablet and desktop.
- It meets the basic accessibility and performance requirements above.
- SEO metadata is present and accurate.
- No invented claims, contact details or fake portfolio items remain.
- The repository includes clear setup and maintenance instructions.

## 10. Owner-provided information still required

Do not guess these details. Ask the user/owner when they become necessary:

1. WhatsApp number (with country and area code).
2. Whether a separate phone number should be shown.
3. Whether MARAMA has an existing social media profile.
4. Whether the business has a public workshop address (and whether it should be published).
5. Approved logo preference, if any.
6. Actual project photographs and permission to publish them.
7. Any preferred wording about experience, materials, installation, warranties or quote visits.
8. Preferred domain name, if one will be purchased.

## 11. AI agent operating protocol — conserve tokens and requests

This section is mandatory for any coding agent implementing the plan.

### Core rule: work in small, bounded tasks

- Execute only the current phase or explicitly requested task.
- Do not attempt the entire website in one response/session.
- Before coding, inspect only the files relevant to the current task.
- Make the smallest coherent change that advances the current checkpoint.
- Stop after the task is complete and provide a concise handoff.
- Do not continue into the next phase without a new instruction or an explicitly agreed multi-step task.

### Minimize context and output

- Read `PLAN.md` once at the start of a session; do not repeatedly print the whole file.
- Read `AGENTS.md` and `README.md` when present.
- Use targeted file reads and searches, not recursive dumps of the entire repository.
- Never dump `node_modules`, `.git`, build output, lockfiles or binary assets into the conversation.
- When inspecting images, list filenames and dimensions first; open only selected images.
- Keep responses concise: summarize changes, checks, blockers and next action.
- Do not paste entire files in the final response unless explicitly requested.
- Prefer focused diffs over rewriting whole files.
- Do not repeatedly explain the project brief back to the user.

### Avoid unnecessary tool/API calls

- Do not browse the web for generic HTML/CSS/JavaScript questions.
- Do not call external services unless a task requires it.
- Do not repeatedly check package versions or hosting status.
- Do not run the same test/build command multiple times if no relevant files changed.
- Batch independent, read-only shell inspections into one command.
- Prefer local documentation already installed in the project.
- Ask before adding dependencies, paid services, external APIs or accounts.
- Never use image generation or external image search as a substitute for the owner's actual project photographs unless the user explicitly asks for generated/stock imagery.

### Plan before editing

For each task, first state internally (or briefly to the user):
1. The exact objective.
2. The files likely to change.
3. The smallest verification command/check.
4. Any missing information that blocks safe implementation.

Then implement. Do not produce a long speculative plan for a small task.

### Limit autonomous loops

- Do not enter repeated self-review or self-correction loops.
- Do not run more than one focused repair pass for a failed check without reporting the issue.
- If a command fails twice for the same reason, stop and report the failure rather than trying random alternatives.
- Do not repeatedly regenerate designs or rewrite working code to chase subjective perfection.
- Do not perform broad refactors unrelated to the current task.

### Preserve progress between sessions

At the end of each task, update a short `IMPLEMENTATION_STATUS.md` (create it if needed) containing:
- Current phase and checkpoint.
- What is complete.
- Files changed.
- Checks run and their result.
- Known blockers / missing owner input.
- The single recommended next task.

Keep this status file concise (ideally under 60 lines). Update it only when progress changes.

At the end of a session, provide a compact handoff prompt the user can paste into a new session. It should point the next agent to `PLAN.md`, `AGENTS.md` and `IMPLEMENTATION_STATUS.md`, and name the next task.

### Protect the project

- Never delete user photos, existing content or configuration without explicit approval.
- Never overwrite original photographs; create optimized copies.
- Never commit API keys, passwords, `.env` files or private customer data.
- Do not deploy or publish until the owner has approved the public-facing content and contact details.
- Do not make purchases, create accounts or change DNS without explicit user approval.
- Do not claim a check passed unless it was actually run.

## 12. Suggested first task for the coding agent

Start with **Phase 0 only**.

Prompt:
"Read `PLAN.md` and inspect the existing repository without modifying application code. Report the current repository state, the files that already exist, the tools/runtime detected, and the missing business assets or information needed for Phase 1. Do not install dependencies, generate the whole website, browse the web, or make changes yet. Keep the report concise."

After reviewing that report, approve the next bounded task.
