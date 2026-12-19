# Fahimeh Reshadati — Design System

A modern dark portfolio system for a software engineer’s personal brand. Blue-gray surfaces create depth. Peach is reserved for actions, active states, and small highlights.

Figma was not available in this workspace. Recreate frames from the tokens, type scale, and component notes below.

## Brand

- Identity: Front-End Developer, Software Engineer
- Tone: precise, calm, editorial, technical
- Motif: layered planes for Interface, Logic, and Data
- Name link in the sticky navigation

## Color

| Token | Hex | Role |
| --- | --- | --- |
| Background | `#20243D` | Page background |
| Primary | `#2D3250` | Nav, alternate section bands, footer |
| Surface | `#424769` | Cards and raised panels |
| Secondary | `#7077A1` | Borders and quiet structural lines |
| Accent | `#F6B17A` | Buttons, active nav, icons, highlights |
| Primary Text | `#F7F5F2` | Headlines and primary text |
| Muted Text | `#C0C3D1` | Body copy, metadata |

Rules:
- Blue-gray surfaces create hierarchy. Peach is used sparingly.
- Primary buttons use peach fill with dark text for contrast.
- Borders are 1px secondary lines. Hover and focus shift to peach.
- Gradients are limited to a single quiet warm wash.

## Typography

- Display and UI: Manrope
- Code labels: Geist Mono
- Hero headline: 48–80px, tight tracking, stacked lines
- Section titles: 32–48px
- Body: 16–18px, 1.7 line height
- Eyebrows: 11–12px, uppercase, 0.22em tracking

## Spacing and grid

- Base unit: 8px
- Content width: 1180px
- Desktop section padding: 112px vertical
- Mobile section padding: 72px vertical
- 12-column desktop grid, 4-column mobile grid
- Card radius: 6px maximum
- Sticky nav height: 72px

## Layout

Single-page structure:

1. Home / Hero
2. About — Beyond the Interface
3. Experience
4. Skills
5. Projects
6. Learning
7. Where I’m Heading
8. Contact

Desktop hero is a two-column editorial split. Mobile stacks the abstract visual under the copy.

## Components

- **Nav:** sticky, translucent primary surface, name link, text links, mobile sheet
- **Buttons:** peach fill or secondary outline, peach hover
- **Cards:** surface fill, secondary border, peach hover
- **Timeline:** vertical secondary rail, year column, responsibility list
- **Skills:** category switcher, technology tiles, no proficiency scores
- **Projects:** custom conceptual UI thumbnails, tags, expandable details
- **Roadmap:** completed / in progress / planned, visually distinct
- **Form:** labeled fields, peach focus, mailto handoff

## Motion

- Fade and 16px rise on section entry
- 180–280ms hover transitions
- Honor `prefers-reduced-motion`
- No floating ornaments or looping decoration

## Content rules

- Keep site facts in `data/portfolio.ts` and bilingual copy in `data/content.ts`
- Use only confirmed contact details, project facts, and learning items
- Do not invent metrics, testimonials, certificates, project URLs, or confidential banking data
- Ongoing study is labeled as learning, never as certification
