# Asad portfolio

Local implementation of the portfolio plan using Next.js, React Three Fiber, GSAP, and Web Audio.

## Run

```powershell
npm.cmd install --cache .npm-cache
npm.cmd run dev -- --port 3000
```

Open http://localhost:3000. For a release build, run `npm.cmd run build`, then `npm.cmd start`.

## Editing

- Project records: `src/content/projects.ts`.
- Portfolio interactions: `src/components/Portfolio.tsx`.
- Curved WebGL gallery: `src/components/Scene.tsx`.
- Synthesized ambience and interaction sounds: `src/lib/audio.ts`.
- Styling and responsive layouts: `src/app/globals.css`.
- Generated artwork and character: `public/images/`.

All current projects are fictional demonstrations. Global indexing is disabled while profile and contact information remain incomplete. Replace demo content and set metadata intentionally before publication.

## Current limits

The character uses an identity-referenced generated transparent full-body image animated with GSAP. It is not a rigged GLB and cannot rotate into accurate side/back views. A real 3D model remains the largest fidelity dependency. The curved project cards are real WebGL meshes. Zero gravity changes their trajectories and the palette. The audio is original synthesized ambience and short cues, not the reference site's soundtrack. Contact details have not been invented.

This is the first implementation milestone. Full reference animation matching, measured shader effects, model-based character motion, real contact links, comprehensive device QA, and production SEO remain tracked in `design-qa.md` and the implementation plan.

## Asset provenance

Built-in Image Generation created the full-body character using the user's supplied portrait as the identity reference, requesting black technical clothing, pink sneakers, raised arms, a bent leg, neutral lighting, and transparency. The exact generation prompt and six-tile artwork prompt are retained in this chat. The character master is `public/images/asad-character.png`; the optimized website asset is `asad-character.webp`. The six concept artworks were generated as a 3-by-2 contact sheet and exported as individual WebP tiles. No 6G Studio production artwork, music, fonts, or model files are included.

## Character and motion update

The character now lives inside the same WebGL scene as the gallery, with shared depth, time-based floating movement, pointer response, scroll-linked yaw, and shader displacement/discard bands. Zero gravity changes the scene to dark with an inverted character treatment. The grid is now curved line geometry rather than a CSS grid.

**The actual GLB is still missing.** The approved Tripo H3.1 generation was rejected by the provider because the account balance is 0 credits; one textured model was quoted at 12 credits. No model job started. The existing raster is explicitly retained as the fallback, with limited yaw so it does not pretend to have side/back geometry.

After a genuine textured model is available, run:

```powershell
node scripts/install-character.mjs path/to/asad-character.glb
```

This checks the GLB container, requires meshes and embedded resources, copies it into public/models, and enables the GLTF loader. The loader centers/scales the mesh and clones its materials for the glitch shader. Inspect orientation and adjust `yaw` in `src/experience/character-asset.ts`. This validation does not certify likeness, material quality, rigging, or topology. A posed mesh supports whole-body rotations; articulated limb animation requires an actual rig and clips.

Motion parameters are in `src/experience/motion.ts`; character uniforms and material injection are in `src/experience/glitch.ts`.

## About and click sound fixes

- About navigation and direct `/about` entry now use the same portfolio component. Refresh and browser Back retain the correct view.
- Fixed the title/character stacking order, separated desktop typography from biography, and added keyboard-focusable, touch-scrollable copy. Gallery gestures only apply on the Works view.
- A delegated click handler covers navigation, categories, mobile filter expansion, project index, project open/close/previous/next, and motion controls. Sound stays opt-in through the existing header toggle. Opening and closing use distinct cues; generic click sounds are no longer duplicated by local handlers.
- Audio checks: `node --experimental-strip-types scripts/test-audio.mjs`. These verify opt-in behavior, concurrent unlocking, cue scheduling, hover throttling, suspension, mute, music reuse, and cleanup with a mocked AudioContext. They do not measure loudspeaker volume or certify browser audio quality.
- Browser verification: Sound on state, About navigation, direct refresh, return to Works, browser Back, no console errors in the checked About load, desktop layout, and actual 390 × 844 viewport readability.
