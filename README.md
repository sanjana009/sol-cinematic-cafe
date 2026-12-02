# SŌL Cinematic Cafe

A cinematic, scroll-driven concept website for SŌL Coffee & Kitchen. The experience opens with a short, layered coffee film and transitions into a GSAP-animated brand runway, followed by a simple visit/contact colophon.

## Highlights

- Four-clip opening sequence with organic video masks and a skip control
- Reduced-motion support that bypasses the opening film
- Scroll-scrubbed brand presentation using GSAP and ScrollTrigger
- Responsive editorial layout with concept photography and video assets
- Accessible controls, semantic page sections, and keyboard-friendly links

## Tech Stack

- React 19
- TypeScript
- Vite 7
- GSAP 3 with ScrollTrigger
- CSS

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

### Production build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Project Structure

```text
src/
  components/
    CinematicSequence.tsx  # Opening video sequence and skip behavior
    SiteHeader.tsx         # Navigation header
    StudioPage.tsx         # Scroll-driven brand runway and visit section
  App.tsx                  # Top-level page composition
  main.tsx                 # React entry point
  styles.css               # Layout, typography, animation, and responsive styles
public/
  assets/
    editorial/             # Concept image assets
    site/                  # Poster and fallback frames
    *.mp4                  # Opening film footage
reference/
  original-reel.mp4        # Source reel reference
```

## Media and Asset Notes

The project includes generated editorial concept imagery and supplied moving footage. Before a commercial launch:

- Replace the generated cafe imagery with approved photography of the real venue.
- Verify the source and commercial-use license for every supplied video clip.
- Replace or document the poster and fallback frames derived from that footage.

Additional details are recorded in [public/assets/ASSET-SOURCES.md](public/assets/ASSET-SOURCES.md).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |

## License

No license has been specified for this project or its media assets.
