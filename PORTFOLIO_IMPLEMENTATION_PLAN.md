# Asad portfolio implementation plan

Prepared 10 December 2026. Scope: planning only. No application, character asset, music, or deployment has been created.

Build a personal portfolio that closely reproduces the composition and interaction language of [6G Studio](https://www.6g-studio.com/): a floating full-body character, spatial project gallery, curved grid environment, glitch transitions, playful typography, and optional sound. Replace the studio identity with Asad, use the supplied face reference for an original full-body character, and start with clearly labeled demo projects that can be replaced without changing the scene code.

The production recommendation is **Next.js and TypeScript for the site, Three.js through React Three Fiber for the scene, GSAP for coordinated transitions, and a small Web Audio controller for sound**. Render meaningful portfolio content as HTML before loading the 3D layer. This keeps the visual experience ambitious while giving visitors and search engines usable pages.

## 1. What fidelity means

The target is close visual and behavioral reproduction with your identity and content. “Exactly the same animations” needs a measured reference capture and comparison pass; it cannot be guaranteed from a URL inspection alone. Matching movement means matching timing, trajectories, easing, camera, deformation, and transitions—not just using the same animation library.

Use these status labels throughout implementation:

- **Observed:** visible in the reference browser or exposed by its rendered page.
- **Proposed:** a concrete implementation choice for your version.
- **To measure:** needs frame-by-frame or listening comparison before it can be called an exact match.

### Reference evidence

Desktop states were inspected at 1440 × 900, including the home scene, category change, zero-gravity control, About entry, Clients controls, Contact, and a project detail overlay. A 390 × 844 viewport exposed a collapsed category control and simplified header DOM. Mobile screenshots were inconsistent during capture, so mobile composition and touch motion still require a reliable device pass.

| Area | Observed reference | Implication for this build |
| --- | --- | --- |
| Entry | Pink loading screen with a centered animated mark | Make a short Asad identity reveal with a usable loading fallback |
| Home | White curved grid, central full-body figure, floating bent artwork panels | Use a real 3D scene with depth and layered HTML controls |
| Character | Dark clothing, bright pink shoes, floating pose, glitch and reflective appearances | Produce your own model and reproduce the material-transition language |
| Navigation | Works, About, Clients, Contact; small uppercase typography | Preserve the compact spatial layout with your own content |
| Filters | Featured work, Social Media, Thumbnails, Music, Corporate, Logos | Make categories data-driven and replaceable |
| Text | Scrambled letter states appeared during control changes | Add short text scrambles without changing accessible names |
| Projects | A white rounded overlay, left metadata column, right image column, blurred scene behind | Implement an accessible modal connected to a real project URL |
| About | Oversized wordmark, character treatment changes, biography and service content | Create an Asad wordmark and scroll-readable biography |
| Clients | Pink scene and Wave/Index controls | Retain the presentation system, but use honest demo labeling initially |
| Contact | Large email and phone areas beside the character | Keep contact routes direct and readable |
| Audio | Sound control switched state; an ambient MP3 resource was observed | Include music and SFX; exact sound identity and timing remain unverified |
| Technical clues | Three.js resource, a GLB avatar, texture maps, Eurostile font resource | A 3D asset pipeline is necessary; these clues do not establish the entire source stack |

The reference also exposed a “Break glass” tooltip, but its trigger and effect were not verified. Treat it as an item for the capture pass, not a confirmed feature specification. The complete zero-gravity trajectory, pointer responses, and all project navigation states also remain to be measured.

Do not reuse the reference studio's client claims, biography, logo, projects, or contact details. Use original or appropriately licensed music, fonts, models, and artwork; availability in a browser is not a license to redistribute them. This plan does not depend on obtaining the reference source code.

## 2. Portfolio structure and content decisions

### Initial routes

| Route | Purpose | Initial indexing policy |
| --- | --- | --- |
| `/` | Immersive gallery plus accessible introduction and project index | Index only when your identity and introductory copy are accurate |
| `/about` | Biography, capabilities, process, links | Index when completed |
| `/projects/[slug]` | Full project detail page, also usable as an overlay | Demo placeholders: noindex; real finished work: index |
| `/clients` | Reference-style Wave/Index presentation | Use “Concept brands” for fictional examples; noindex until useful real content exists |
| `/contact` | Real contact details and availability | Index once contact information is verified |
| `/services/[slug]` | Optional later pages for real service offerings | Add only when each page has substantial distinct content |

Do not add a blog, CMS, contact backend, or extra service pages to the first implementation unless they serve a confirmed need. A reliable email link is enough for the first release.

### Working identity

- Public display name: **Asad**. Confirm your full public name before final SEO titles and structured data.
- Role: leave as `[Your primary role]` until confirmed. The portrait filename mentions Director and Sparklines Studio; that alone is insufficient to establish the exact professional positioning.
- Proposed visual identity: black and white with the reference's vivid pink used as an accent, a custom Asad mark, and your recognizable face and sunglasses.
- Location, experience, availability, studio relationship, client names, email, phone, and social URLs: content fields awaiting your actual details.
- If you do SEO professionally, use appropriate service and project categories. “For my portfolio for SEO” is interpreted here as a search-friendly portfolio, not proof that SEO is your profession.

### User journeys

1. **Explore:** open home → see your name and visual scene → scroll or drag through projects → choose a category → open a project → close to the same gallery position.
2. **Evaluate:** enter through a search result → read the full case study immediately → see your contribution and process → follow a relevant contact link.
3. **Contact:** open Contact from any route → use email or an actual messaging link without needing to manipulate the character.
4. **Low motion or low power:** access the same information through a static poster and normal project list.

### Screen specifications

**Home:** fixed compact header; central figure; projects at varying depths; subtle grid environment; category controls on desktop; optional side band for real clients or clearly named concept brands; footer sound/motion controls. Add a concise visible identity line and an accessible “View project list” option so visitors do not need to infer your profession from thumbnails.

**Project detail:** large white panel over a softened scene. Desktop starts with roughly 35% text and 65% media, then tune to reference measurements. Include project title, summary, role, category, year when real, deliverables, process, gallery, and next/previous controls. Mobile becomes a single column. Keep close reachable while scrolling. A direct URL renders the same content as a complete page.

**About:** large Asad wordmark, introductory paragraph, fuller biography, services, process, and verified social links. The text must remain selectable and readable. Use masked or staggered text reveals as decoration around semantic paragraphs.

**Clients or concept brands:** two modes share one dataset. Wave is the expressive presentation; Index is a readable list. With dummy projects, visibly call this “Concept brands,” and do not say these organizations hired you.

**Contact:** email and a second real contact method positioned around the character. If no phone number is supplied, substitute an actual professional profile rather than a dummy phone link. Optional glass-break interaction is secondary and cannot hide the only way to contact you.

## 3. Reference capture before implementation

This is the first implementation milestone. It closes the gap between a close recreation and a measured match.

1. Capture the reference at 1440 × 900 and 390 × 844, plus one actual iPhone and Android phone if available. Keep browser zoom at 100% and record device pixel ratio.
2. Record the first visit, warm reload, idle scene for 15 seconds, a fixed scroll sequence, reverse scroll, pointer movement, touch drag, each filter, each navigation route, project opening and closing, next/previous, zero gravity on/off, and sound on/off.
3. Capture both sound-disabled and sound-enabled runs. Record audio only for reference analysis, not as an asset to ship.
4. Sample transitions at 0%, 25%, 50%, 75%, and 100%. Use the same trigger and viewport for the implementation.
5. Measure normalized character bounds, camera framing, panel sizes/depth order, control positions, colors, fonts, durations, and easing. Separate loading/network delay from deliberate animation time.
6. Identify whether scroll moves the camera, the gallery, the figure, or multiple groups. Do not infer this solely from one screenshot.
7. Verify the hidden interaction suggested by the glass tooltip. Omit it from committed scope until its visible behavior is documented.
8. Store a reference ledger with route, trigger, initial state, final state, desktop/mobile behavior, timestamped captures, and confidence.

Suggested future evidence layout:

```text
docs/reference/
  observations.md
  motion-measurements.csv
  audio-cue-map.csv
  desktop/
  mobile/
  recordings/
```

Record permission/license status separately for any asset intended for actual reuse. Reference captures are comparison material, not production artwork.

## 4. Technical architecture

### Recommended components

| Concern | Proposed tool or approach | Why |
| --- | --- | --- |
| HTML and routing | Next.js App Router, React, TypeScript | Pre-rendered content, project routes, metadata, shared layouts |
| 3D rendering | Three.js through React Three Fiber | Character, camera, depth, curved cards, custom materials |
| Scene helpers | Selected Drei utilities | Loaders and performance helpers where they reduce custom work |
| Transition coordination | GSAP timelines | One sequence can coordinate DOM, camera targets, and shader uniforms |
| Audio | Native Web Audio plus an HTML audio element where useful | Explicit control over unlock, loop, cue timing, and volume |
| Styling | CSS Modules and shared design tokens | Precise styles without an extra component theme |
| Content | Typed local data and MDX for real case studies | Easy replacement; no CMS account required initially |
| Asset creation | Blender and an image editor | Model cleanup, rigging if needed, UVs, textures, export |
| Tests | Playwright, targeted unit tests, accessibility checks, performance traces | Validate behavior and visual fidelity |

Select compatible maintained package versions at implementation time and commit a lockfile. This is a proposed architecture, not a claim that 6G Studio uses Next.js or React Three Fiber.

GSAP timelines support coordinated sequences; keep one transition coordinator rather than scattering unrelated timers. See the [GSAP timeline documentation](https://gsap.com/docs/v3/GSAP/Timeline/).

### Layer boundaries

```text
Pre-rendered page and real links
        |
        +-- HTML navigation, text, project list, project detail, contact
        |
        +-- Client experience controller
                +-- Persistent 3D canvas
                +-- Scene and animation state
                +-- Audio controller
                +-- Quality and motion preferences
```

- Keep document content server-renderable. Isolate browser APIs inside client modules.
- Mount the 3D renderer once in a shared layout where practical. Changing category should not recreate the GPU context.
- Dynamically load the scene after the core page and initial poster are usable.
- Keep project data outside scene code. Both HTML and 3D consume the same IDs and asset metadata.
- Use CSS for basic hover/focus states, GSAP for bounded transitions, and the render loop for continuous 3D movement. Do not let two systems write the same property at once.
- Use refs/uniforms for per-frame movement; avoid triggering React renders every animation frame.
- Release textures, geometries, event listeners, audio nodes, and timeline handles when their ownership ends.

### State model

Maintain independent state domains:

```text
route: works | about | clients | contact | project
scene: loading | ready | transitioning | fallback
gallery: category, activeProjectId, progress, savedReturnPosition
motion: full | reduced | paused
gravity: normal | zero
audio: disabled | unlocking | enabled | suspended | failed
quality: high | medium | low | static
```

Navigation remains authoritative even if an animation is interrupted. On rapid navigation, cancel or supersede the previous transition and settle in the newest destination. Do not let an old timeline navigate the visitor back later.

### Real URLs and overlays

Use `/projects/[slug]` as the canonical project address. Opening a card from home can show an intercepted modal route, while refreshing that URL shows a normal full page. Next.js documents this pattern in [Intercepting Routes](https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes).

On modal open: record focus, category, and gallery progress; suspend background input; update the URL; focus the heading or close control. On close: restore the gallery and focus. Escape and browser Back must work. If a direct visit has no gallery history, provide a normal “Back to work” link rather than blindly navigating away.

## 5. Creating your full-body character

### Input and limits

Use [your supplied portrait](https://res.cloudinary.com/vt5gqi1c/image/upload/v1795008954/Asad_-_Director_-_Sparklines_Studio.png) as the identity reference. It was viewed as a 4304 × 3968 image showing a frontal face with dark hair and sunglasses. Inspect actual alpha transparency during asset preparation; do not infer it from the browser's background color.

A single frontal image does not contain accurate side/back head geometry or body information. A body and unseen angles must be designed. Preserve visible facial proportions, hair silhouette, skin tone, and sunglasses. Do not claim a generated body or side profile is an exact scan of you.

### Preferred production path

1. Prepare a clean face reference at full quality and a smaller working copy.
2. Create a full-body concept: dark jacket or hoodie, loose dark trousers, and pink accent sneakers are the proposed starting outfit because they fit the reference's silhouette. Keep the face recognizable rather than covering it with extra accessories.
3. Produce front, three-quarter, side, and back design views. Treat generated unseen angles as proposals and inspect for consistency.
4. Create or adapt an original/licensed human mesh in Blender. Fit the head, hair, and glasses to the reference. Model a clean neck junction, hands, clothing, and shoes.
5. UV unwrap and texture. Correct front-projected facial texture stretching at the temples, ears, and jaw. Avoid baking strong lighting into the face texture.
6. Establish the floating pose: raised arms, bent leg, readable silhouette, and enough separation between limbs for the camera views.
7. Decide whether the captured reference needs only whole-model transforms or actual limb deformation. A static posed mesh is sufficient for rigid drift; add a skeleton and clips only where articulation is required.
8. Prepare separate material groups for skin, hair, glasses, clothing, and shoes. Use a shared reveal mask for glitch/dissolve transitions.
9. Export a web GLB, validate scale/origin, inspect normals and texture color space, and test under the actual browser lighting.
10. Make a high-quality static poster from the same camera and lights for loading, reduced motion, and WebGL failure.

### Asset deliverables

| Asset | Purpose |
| --- | --- |
| `asad-character.blend` | Editable master scene and materials |
| `asad-character-high.glb` | Main desktop model |
| `asad-character-low.glb` | Reduced detail model for constrained devices |
| Base color, normal, roughness maps | Controlled material appearance |
| `asad-poster.webp` | Static fallback matching the 3D framing |
| Character preview sheet | Front, side, back, and key animation poses |
| Asset manifest | Source, ownership/license, dimensions, size, export settings |

Provisional budgets: approximately 40–80k triangles for the main visible character and 15–30k for the low tier; 1–2k textures; compressed model plus texture transfer target of 3–6 MB for desktop and 1–3 MB for mobile. These are profiling targets, not hard guarantees or values measured from the reference.

Choose the supported geometry and texture compression pipeline after testing decoder cost and target browsers. A small download can still consume substantial GPU memory once decoded.

### Fallback path

A full-body cutout with a shallow depth effect can support an early layout prototype. It cannot pass final fidelity checks for side views, reflections, body rotation, or depth occlusion. Do not quietly ship it as equivalent to the requested 3D character.

### Concept brief for a later image generation step

> Use the supplied portrait as the identity reference. Create a full-body concept of the same adult person, preserving the visible face, hairstyle, skin tone, and black sunglasses. Add a dark relaxed jacket, loose dark trousers, and vivid pink sneakers. Use a suspended floating pose with raised arms and one bent leg, clean separation between limbs, neutral studio light, and no text or logos. Produce a front concept first, then consistent turnaround views. The output is concept art for a 3D model, not a finished rigged asset.

No character generation is part of this planning deliverable.

## 6. Scene construction guide

### Environment and camera

- Build the white curved grid as a low-cost mesh or shader surface. Match line spacing, curvature, falloff, and camera perspective from the reference captures.
- Use a perspective camera with measured framing. Keep camera FOV and distance in configuration, not scattered constants.
- Anchor the character near the visual center; reserve clear regions for navigation and filter controls.
- Use restrained lighting and subtle environment reflections. Avoid expensive real-time shadows unless they visibly contribute to the measured target.
- Keep post-processing behind the HTML controls so labels remain crisp.

### Floating projects

Represent cards as subdivided planes with textures. Preserve each artwork's aspect ratio. Assign stable IDs, seeded positions, depth, rotation, and motion phase; do not randomize everything on every render.

Use a vertex shader for curvature and gentle deformation. Candidate parameters are `bend`, `waveAmplitude`, `waveFrequency`, `hoverAmount`, and `scrollVelocity`. Larger deformations need accurate hit testing: use a deformed collision proxy or account for the deformation in picking, because default CPU raycasts may not match a vertex-displaced surface.

Maintain a limited number of active cards near the camera. Recycle slots as the gallery progresses and preload only the next likely textures. An apparently continuous gallery should not render hundreds of high-resolution textures at once.

Pointer selection uses raycasting and resolves to a project ID. Distinguish drag from click with a small movement threshold. Exclude pointer events that begin on HTML controls. Touch must have clear tap targets and must not require hover to reveal a title.

### Motion math

Use elapsed seconds and frame delta, not a fixed amount per frame. For damped motion, a candidate form is:

```text
blend = 1 - exp(-responseRate * deltaSeconds)
current = current + (target - current) * blend
```

Clamp a large delta after tab resume. Use quaternion interpolation for substantial 3D rotation. Separate the character's authored pose/animation from its scene-level position and rotation so those systems do not fight.

For scroll input, normalize wheel delta modes and touch deltas; clamp spikes; update a target progress; damp the visible progress. Only intercept wheel/drag in the immersive gallery. Use normal document scrolling in About and project detail. Keyboard users need an equivalent project list and navigation controls.

### Glitch and reflective treatments

Use bounded shader effects, not a permanent full-screen disturbance:

- Quantized horizontal displacement bands and a reveal mask for the character.
- Brief color-channel separation and emissive pink accents.
- A controlled reflective material blend where captured.
- Edge distortion or blur only in the scene regions that require it.
- A seeded noise pattern during QA so frame comparisons are meaningful.

Each effect must have a neutral state, a maximum intensity, a duration, and an interruption cleanup. Reduced motion replaces these effects with a short fade or immediate state change.

## 7. Animation specification

**All durations below are proposed starting values, not measured values from 6G Studio.** Replace them with the capture ledger before claiming exact fidelity. Each row needs desktop, touch, reduced-motion, and interruption behavior.

| ID | Trigger and visual outcome | Starting specification | Implementation |
| --- | --- | --- | --- |
| M01 | First visit → identity reveal | 0.8–1.4 s once critical content is ready; no forced delay | Asad mark timeline and pink screen reveal |
| M02 | Scene becomes ready → figure resolves | 0.6–1.0 s glitch-to-clean reveal | Shared character mask and displacement uniforms |
| M03 | Home idle → subtle suspended movement | 5–8 s loop; roughly 1–2% of figure height | Scene group drift; authored limb clip only if needed |
| M04 | Pointer movement → restrained response | 180–300 ms effective smoothing; small rotation range | Normalize pointer, clamp, damp; disable on coarse pointers |
| M05 | Scroll/drag → gallery progression | 150–350 ms settling target, then calibrate | One progress controller drives card/camera targets |
| M06 | Card focus/hover → selection feedback | 160–240 ms in, 180–280 ms out | Small scale/depth/curvature change and readable label |
| M07 | Filter change → replace artwork set | 450–750 ms, with 30–60 ms staged offsets if needed | Exit, update stable IDs, enter; cancel stale loads |
| M08 | Project open → focused detail | 450–700 ms | Scene softens, overlay enters, URL/focus update |
| M09 | Project close → gallery restored | 300–500 ms | Restore saved progress/category and focus |
| M10 | Navigation → destination scene | 550–900 ms | One route timeline for scene and HTML |
| M11 | About entry → large wordmark and figure treatment | 600–1000 ms | Mask reveal, material blend, measured layout transition |
| M12 | About scroll → biography reveal | 250–450 ms per group; small stagger | Semantic text plus decorative masks |
| M13 | Clients Wave ↔ Index | 450–700 ms | Deterministic positions keyed by client ID |
| M14 | Zero gravity on/off | 800–1200 ms to enter/settle | Blend between controlled layouts; measure actual free-motion behavior |
| M15 | Label interaction → letter scramble | 180–300 ms | Animate visual layer only; stable accessible label |
| M16 | Sound enabled → icon responds | 200–350 ms UI transition | Icon tracks actual sound state; optional analyser |
| M17 | Contact entry → contact composition | 550–900 ms | Character reframe and HTML text reveal |
| M18 | Glass interaction if confirmed | To measure before specification | Optional effect with an ordinary accessible contact path |

Do not add a physics engine simply because the control is called zero gravity. First reproduce the captured motion with deterministic trajectories. Use physics only if collisions or free manipulation are actually required. If used, run a fixed simulation step with render interpolation and bounded velocities.

### Transition contract

Every animation function must define:

1. Preconditions and owner of each animated property.
2. Start and end values, easing, duration, and offsets.
3. Whether it reverses, restarts, or is superseded on repeated input.
4. When content, URL, and focus change.
5. Sound event and whether it can fire again.
6. Reduced-motion equivalent.
7. Cleanup on unmount, route change, quality change, and WebGL loss.

No loading animation can block access indefinitely. If critical scene assets fail or exceed a proposed 5-second wait, show the poster and project list with an optional retry.

## 8. Background music and sound effects

The reference sound toggle and ambient resource were verified; the exact music, loudness, sonic texture, cue count, and synchronization were not audibly verified. The following is the proposed sound system to fulfill your request.

### Visitor experience

- Start silent and show a clear Sound on/off control in the header.
- A deliberate activation unlocks audio and fades in the background loop.
- Keep the same music instance across client-side navigation; opening a case study must not restart it.
- Store the user's preference, but handle browser restrictions on later visits. A stored preference is not permission to assume playback succeeded.
- Show “on” only after playback actually starts. If blocked or failed, leave the site usable and offer another activation.
- Provide music and effects volume settings behind a compact control if needed. The single main toggle mutes both.

Audible autoplay is subject to browser blocking. Design around user activation and rejected playback promises, as explained in [MDN's autoplay guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay).

### Proposed asset and cue list

| Asset | Brief | Trigger and playback rule |
| --- | --- | --- |
| `ambient-loop` | Original/licensed understated electronic atmosphere, no vocal distraction, seamless loop | Start after enable; continuous across routes |
| `ui-hover` | Very soft short tick | First hover/focus entrance; 80–120 ms cooldown |
| `ui-select` | Clear but quiet confirmation | Category or mode actually changes |
| `project-open` | Short filtered sweep | Once at the opening transition cue |
| `project-close` | Softer reverse sweep | Once on a committed close |
| `route-change` | Restrained transition sound | One cue per completed route request |
| `glitch` | Brief digital texture | Character reveal or major transition, not every frame |
| `gravity-toggle` | Soft airy transition | Once when the mode changes |
| `glass-break` | Optional controlled effect | Only if reference behavior is confirmed and included |

Suggested production format: keep lossless masters; export compatible compressed delivery formats after browser testing. A 45–90 second music loop is a starting brief, not the reference track's measured length. Budget roughly 1–2 MB for the initial compressed loop and under 500 KB for short effects, subject to quality checks.

### Audio engineering

- Use separate music and effects gain buses feeding a master gain.
- Stream a long background loop if appropriate; decode short effects once and create a new source node per playback.
- Prepare decoded assets before starting a timed transition so network delay does not desynchronize cues.
- Schedule cues using the audio clock and transition markers. Do not attach sounds to every animation update.
- Start at restrained levels; tune against the actual masters. Nominal UI sliders do not guarantee equal perceived loudness across files.
- Avoid stacking unlimited effects; cap concurrency and debounce repeated hover events.
- Ramp gain to avoid clicks when muting and resuming.
- Pause or suspend when the page is hidden. Resume only if sound was previously enabled, the page is visible, and playback is permitted.
- If a project video has its own audio, duck or pause background music and restore it afterward.
- Cancel obsolete scheduled cues when transitions are interrupted. Prevent duplicate music instances during remounts or development hot reloads.
- Never make sound the sole indication of a successful action.

## 9. Demo project guide

Use six fictional briefs with varied artwork proportions. These are proposed demo records, not completed work or actual client engagements. Label cards and details **“Demo project — fictional brief”** until real work replaces them.

| Demo | Category | Visual direction | Planned deliverables |
| --- | --- | --- | --- |
| Orbit Festival | Branding | High-contrast typography with a pink accent | Identity system, poster, ticket, social tile |
| Frame One | Thumbnails | Bold editorial faces and clear episode hierarchy | Three 16:9 thumbnails and a comparison board |
| Northline | Corporate | Restrained monochrome layouts with one accent | Pitch deck cover, selected slides, report cover |
| Pulse Sessions | Music | Expressive type and motion-friendly composition | Square cover, vertical poster, title card |
| Forma Goods | Social Media | Product-focused consistent grids | Carousel, portrait post, story assets |
| Mono Lab | Logos | Simple identity studies in black and white | Logo sheet, small-size tests, applications |

Make these assets during implementation with original artwork or licensed inputs. Avoid using real brands' marks to imply work you did not do. Check names before public use if they become more than temporary demo labels.

Each demo needs a thumbnail, 3–5 detail images, alt text, and a short fictional brief. Use mixed 16:9, 4:5, and 1:1 proportions to exercise the gallery layout. Do not invent client testimonials, awards, traffic gains, revenue, or conversion results.

### Project record contract

```ts
type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  featured: boolean;
  order: number;
  status: 'demo' | 'draft' | 'published';
  projectKind: 'fictional-brief' | 'self-initiated' | 'client';
  client?: string;
  year?: number;
  role: string;
  summary: string;
  brief: string;
  approach: string;
  deliverables: string[];
  outcome?: string;
  cover: { src: string; width: number; height: number; alt: string };
  gallery: Array<{
    src: string;
    width: number;
    height: number;
    alt: string;
    caption?: string;
  }>;
  seo: { title: string; description: string; indexable: boolean };
};
```

Derive effective indexability from both status and the SEO flag; a demo must not accidentally become indexable because one field is changed. Validate duplicate slugs, missing assets, missing dimensions, and empty required copy during build.

### Replacing demos with real projects

1. Add a new real project record with an honest title and stable slug.
2. Add optimized artwork and accurate alt text; confirm publication rights for client work.
3. Write the problem, your exact role, constraints, approach, deliverables, and outcome. Include metrics only with a real basis.
4. Preview the card, filters, modal, direct route, social preview, and mobile images.
5. Set the real record to published and indexable after review.
6. Remove the demo from featured results. Do not merely change its fictional name and retain invented copy.
7. If replacing an existing public URL with the same underlying work, preserve the slug or use a relevant permanent redirect. Do not redirect unrelated removed demo pages to arbitrary case studies.
8. Regenerate the sitemap and verify the published page's metadata and HTTP response.

## 10. SEO implementation guide

### Content must exist outside the canvas

The character and 3D cards are the visual presentation. Titles, descriptions, links, biography, and case studies must also exist in meaningful HTML. Provide visitors the same content that crawlers receive; do not use an invisible keyword block.

Google recommends server-side rendering or pre-rendering where useful and discovers URLs through crawlable links. Use real anchors with project URLs and readable initial HTML, following [Google's JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

A visible project-list option can use the same dataset as the scene. The initial page should show your name, role, a short introduction, and a route into your work before the GLB is ready. A no-JavaScript visit still needs usable navigation and case studies.

### Metadata and URL rules

- One canonical production hostname, consistent redirects, and HTTPS.
- Unique page titles and useful descriptions. Example template: `[Project] — [Service] by Asad`.
- A home title such as `Asad — [Confirmed Role] Portfolio`; replace the bracketed field before launch.
- Self-referencing canonical URLs for real pages. Filter-only states generally canonicalize to the gallery unless you later create useful dedicated category pages.
- Open Graph image, title, and description for each published case study; a default Asad social card for general routes.
- Sitemap includes only canonical indexable pages. Use meaningful modification dates rather than changing all dates on every build.
- Valid 404 responses for unknown projects; no soft-404 page that returns 200 for arbitrary slugs.
- Optimize image dimensions, file sizes, alt text, and descriptive filenames. Preserve artwork legibility.

Use Next.js metadata on server-rendered routes and its image conventions as described in [Metadata and OG images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images).

### Dummy content policy

Keep staging private or noindex. On a public initial portfolio, the accurate About and home introduction may be indexable while placeholder project routes remain `noindex, follow` and stay out of the sitemap. Do not block those URLs in robots.txt if you need crawlers to see their noindex instruction. See [Google's noindex documentation](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

An actual self-initiated project can eventually be indexable if it contains substantial original work and is honestly identified. A dummy brief with filler text is not a search acquisition strategy.

### Structured data

Use [Person](https://schema.org/Person) for your identity and [CreativeWork](https://schema.org/CreativeWork) for appropriate completed projects. Include only fields backed by visible content: real name, canonical URL, image, confirmed role, real profile links, and project creator. Use Organization separately only if the site truly represents a studio. Do not invent reviews, ratings, awards, or affiliations. Structured data is descriptive and does not guarantee a search feature or ranking.

### Search content strategy

Start with your name and confirmed role. Each genuine case study should address a specific service and project type naturally. Add service pages later when you can explain deliverables, process, audience, and relevant proof. Avoid thin location pages and repeated keyword variations.

At launch, verify the domain in Search Console, submit the sitemap, inspect representative routes, and confirm that text and images are accessible in rendered results. Track branded queries, relevant non-branded queries, case-study engagement, and contact intent. Do not promise rankings from an animation-heavy launch alone.

## 11. Mobile, accessibility, and failure behavior

### Responsive plan

The mobile reference showed a collapsed filter control; exact scene framing and touch behavior still need measurement. Use these implementation defaults until that pass is complete:

- Desktop: preserve the central figure, side controls, and layered cards.
- Tablet: reduce side density, enlarge controls, and keep artwork away from navigation.
- Phone: use fewer visible cards, a compact category selector, reachable sound/motion controls, and a camera composition fitted to the actual available height.
- Use touch drag with click/drag discrimination; provide a conventional list option.
- Use `dvh` and safe-area insets where appropriate. Check orientation changes and mobile address-bar resizing.
- Avoid hover-only project names. Maintain comfortable tap targets around small visual labels.
- Keep project detail and biography on normal scroll; do not hijack every gesture.

### Accessibility

- Real links and buttons, visible focus, skip link, semantic headings, and logical tab order.
- A DOM equivalent for each meaningful canvas action.
- Focus trap only inside an active modal, Escape dismissal, inert background, and focus restoration.
- Stable accessible labels for scrambled text. Keep purely decorative duplicates hidden from assistive technology.
- Respect `prefers-reduced-motion`; also offer a pause-animation setting because the scene otherwise moves continuously.
- Reduced motion uses static composition and simple fades, with no drifting, large spatial travel, or glitch flashes.
- Avoid rapid high-contrast flashing; verify the final glitch treatment rather than assuming a short effect is safe.
- Check text contrast and 200% zoom. The reference's small navigation typography may need larger invisible hit areas and selective size adjustments.

### Failure matrix

| Failure | Required behavior |
| --- | --- |
| GLB or texture unavailable | Poster and working project list; retry is optional |
| WebGL unsupported or context lost | Readable HTML route; no blank full-screen canvas |
| Audio blocked or missing | Remain silent; sound status stays accurate |
| Slow network | Core content appears before heavy assets; no indefinite loader |
| JavaScript disabled | Portfolio content and links remain usable |
| Low frame rate | Lower DPR, effects, card count, and model detail; offer static mode |
| Returning from hidden tab | Clamp simulation delta; resume only permitted motion/audio |
| Unknown project slug | Proper 404 with a useful route back |

## 12. Performance budgets and loading order

Treat these as initial engineering budgets to validate on representative hardware:

| Item | Initial target |
| --- | --- |
| HTML shell, critical CSS/JS, font, poster | About 500–800 KB compressed transfer before optional 3D |
| Deferred scene runtime | About 350–700 KB compressed; inspect actual dependency output |
| Character and textures | Desktop 3–6 MB; mobile 1–3 MB |
| First nearby gallery textures | About 1 MB, then stream more as needed |
| Background audio | Deferred until activation; roughly 1–2 MB loop target |
| Device pixel ratio | Start capped around 1.5 desktop and 1–1.25 mobile, then profile |
| Animation | Aim for 60 fps on chosen desktop hardware and stable 30+ fps on representative phones |

Load sequence: readable HTML → critical styles/font → poster → scene runtime → low-cost environment and character → nearby cards → remaining assets on demand → audio after user activation. Do not preload all high-resolution case-study images or music in the initial request.

Avoid unnecessary draw calls and material instances. Reuse geometry and materials where suitable, cap active cards, dispose old textures, and measure GPU memory as well as download size. Pause rendering while hidden. When the scene is paused or static, render on demand rather than maintaining an idle loop. React Three Fiber documents these tradeoffs in [Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance).

Target field Core Web Vitals at the 75th percentile, separately for mobile and desktop: **LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, CLS ≤ 0.1**, per [web.dev](https://web.dev/articles/vitals). Lab tests guide development; they are not proof of field performance. A fast poster must be a useful first experience, not a way to conceal an unusable scene that loads much later.

## 13. Suggested future repository layout

This is a design for the later implementation, not files created now.

```text
src/
  app/
    layout.tsx
    page.tsx
    about/page.tsx
    clients/page.tsx
    contact/page.tsx
    projects/[slug]/page.tsx
    @modal/default.tsx
    @modal/(.)projects/[slug]/page.tsx
    sitemap.ts
    robots.ts
    not-found.tsx
  components/
    layout/
    controls/
    project-detail/
    accessible-project-list/
  experience/
    ExperienceRoot.tsx
    Scene.tsx
    Character.tsx
    ProjectGallery.tsx
    GridEnvironment.tsx
    CameraRig.tsx
    transitions/
    shaders/
    audio/
    quality/
  content/
    profile.ts
    projects/
    categories.ts
  lib/
    content-validation.ts
    metadata.ts
    structured-data.ts
  styles/
    tokens.css
    globals.css
public/
  models/
  textures/
  images/projects/
  images/character/
  audio/
  fonts/
tests/
  routing/
  interaction/
  accessibility/
  visual/
docs/
  reference/
  asset-manifest.md
  audio-cue-map.md
  animation-spec.md
  content-editing.md
  deployment.md
  design-qa.md
```

Keep large editable Blender/audio masters in appropriate asset storage rather than forcing every deployment to carry production source files. Preserve a manifest linking web exports to their editable masters.

## 14. Implementation phases and completion gates

Estimates are planning ranges for an experienced developer with access to 3D/art support. They exclude time waiting for approvals or missing content. They are not a delivery commitment.

| Phase | Work | Gate before proceeding | Indicative effort |
| --- | --- | --- | --- |
| 1. Capture and specification | Reference ledger, motion/audio measurements, identity assumptions | All required reference behaviors documented or explicitly marked unresolved | 2–3 working days |
| 2. Asset production | Character concepts, model, textures, fallback, demo artwork, audio masters | Character likeness and silhouette accepted; assets load in browser | 5–10 days |
| 3. Content foundation | Routes, semantic pages, project data, metadata, fallback list | Direct routes and no-JS content work before 3D | 2–4 days |
| 4. Scene prototype | Camera, grid, character, gallery, pointer/scroll | Home composition matches reference checkpoints | 4–6 days |
| 5. Transitions and routes | Filters, project modal, About, Clients, Contact, zero gravity | Interaction matrix passes with rapid input and Back/refresh | 4–6 days |
| 6. Audio and preferences | Unlock, music continuity, cues, mute, suspend, reduced motion | No duplicate loops or unwanted autoplay; states stay accurate | 1–2 days |
| 7. Responsive and performance | Real phones, quality tiers, memory, assets, accessibility | Representative devices remain usable and motion stays stable | 3–5 days |
| 8. Fidelity and release | Side-by-side QA, content check, deployment validation | Required acceptance checks pass and remaining differences are documented | 2–4 days |

Total planning range: approximately **23–40 person-days**. Some asset and foundation work can overlap, but character quality and shader matching remain critical dependencies. A fast rough prototype is a separate milestone and should not be described as the exact final experience.

### Scope priorities

**Required:** your full-body character, reference-style home scene, curved project panels, measured major transitions, filters, real project routes and overlays, sound toggle and music, essential SFX, responsive layouts, accessible fallback, metadata, demo replacement workflow.

**After core fidelity:** subtle hover details, exact reflective/glitch polish, expanded client wave behavior, and any verified glass interaction.

**Later:** CMS, large editorial section, richer analytics, contact backend, and new service pages. Do not let these consume time before the requested experience works.

## 15. Acceptance and verification guide

### Functional acceptance

- Every category shows the correct records; repeated toggles do not duplicate meshes or leak textures.
- Each card opens the right URL and content. Direct navigation, refresh, Back, Forward, Escape, next/previous, and close work.
- Closing returns to the original gallery position and focused element.
- Fast route changes settle in the latest destination without overlapping input layers.
- Zero gravity enters and exits smoothly; normal mode restores a stable usable layout.
- Audio activation, mute, resume, tab hiding, failure, and video ducking work without duplicate tracks.
- No project navigation requires sound, hover, WebGL, or motion.

### Visual and animation acceptance

Use identical viewport, device pixel ratio, content density, and input scripts. Compare composition first, then trajectory, then timing, then shaders and small controls. Personalized face/wordmark and original project artwork are intentional differences and must be excluded from automatic pixel matching.

For deterministic QA, fix random seeds, pause at selected timeline positions, and replace live clocks with a test value in the implementation test mode. Compare critical frames side by side and overlay them where useful.

Proposed tolerances to agree after capture:

- Major anchors within roughly 2% of viewport dimensions at the sampled states.
- Core transition duration within 5% of the measured reference, with a practical 50 ms minimum tolerance.
- No clipping, pop-in, incorrect depth order, stale labels, or visual jumps during reversal.
- The figure stays recognizable and has clean neck, glasses, hair, hand, and clothing geometry at all required angles.
- Shader appearance is reviewed in motion as well as still frames.

These tolerances define a close match, not a mathematically identical result. Record remaining differences rather than declaring “exact” after only checking the landing screenshot.

### Accessibility and resilience acceptance

Check keyboard-only operation, screen-reader names and navigation, reduced motion, paused motion, 200% zoom, touch, slow network, missing assets, disabled JavaScript, unsupported WebGL, and lost graphics context. Use real Safari/iOS and Android tests for the audio behavior; desktop emulation alone is insufficient.

### SEO acceptance

Inspect raw HTML responses for a unique title, description, canonical, readable main content, and real project links. Verify demo noindex, sitemap exclusions, correct 404s, valid structured data, image dimensions, and social previews. Confirm production metadata uses the actual domain and contains no bracketed placeholders.

### Performance acceptance

Profile the home entry, continuous gallery exploration, filter changes, modal opening, and 10 repeated route cycles. Look for memory growth, long tasks, repeated decodes, and increasing draw calls. Run Lighthouse and representative throttled tests, then monitor field data after launch. Lower quality gracefully before sacrificing basic interaction reliability.

## 16. Deployment and ongoing maintenance

1. Choose a host that supports the selected Next.js rendering and route features. Create a preview deployment first.
2. Keep preview/staging out of search results and protect it if it contains private client material.
3. Configure the real domain, HTTPS, redirect policy, cache headers, image delivery, and any required remote image allowlist.
4. Use versioned asset filenames and CDN caching. Do not hotlink the reference studio's production assets.
5. Check case-study refreshes and 404 behavior on the deployed host, not only the local dev server.
6. Confirm public contact links and project claims, then enable indexing only for completed pages.
7. Record a rollback target and test that content/data changes do not require editing shader code.
8. After launch, watch route errors, asset failures, audio failures, real-user performance, Search Console indexing, and contact clicks.

For basic analytics, track project opens, category selections, contact link clicks, and optional sound activation. Do not collect unnecessary personal information or record private form contents. Analytics should remain outside the animation frame loop.

## 17. Handoff checklist and later implementation prompts

Before final launch, obtain your confirmed public name, primary role, actual services, biography, location if public, contact details, studio relationship, social links, domain, final outfit preference, and approved real content. These do not block planning or a clearly labeled demo build.

The finished implementation handoff should include the application source, lockfile, editable asset references, export manifest, motion specification, audio cue map, content editing guide, deployment guide, and evidence-backed QA report.

Use these prompts for staged implementation later:

**Capture and foundations**

> Read PORTFOLIO_IMPLEMENTATION_PLAN.md. Implement only the reference capture and content foundation phases. Verify the remaining motion and mobile details, record evidence and proposed values separately, then create semantic routes and the demo project data. Preserve the plan's distinction between demo and real work. Do not deploy publicly.

**Character and gallery**

> Continue from the accepted reference ledger. Produce the original full-body Asad character using the supplied portrait, validate the likeness and web exports, then implement the camera, curved grid environment, floating project planes, and input controller. Compare against the measured reference before adding secondary effects.

**Transitions and audio**

> Implement the measured animation matrix, route-aware project overlays, filters, About, concept-brand views, Contact, and zero gravity. Add opt-in background music and event-based SFX through one persistent audio controller. Verify interruption, reduced-motion, tab visibility, and browser Back behavior.

**Release verification**

> Run the acceptance matrix in PORTFOLIO_IMPLEMENTATION_PLAN.md on desktop and real phones. Fix material fidelity, accessibility, routing, SEO, and performance issues. Produce a comparison report with honest remaining differences and a preview deployment. Keep demo project routes noindex until replaced with approved real work.

The first concrete milestone is a measured reference specification plus an accepted character concept. The full implementation can then proceed against evidence instead of guessing at the effects.
