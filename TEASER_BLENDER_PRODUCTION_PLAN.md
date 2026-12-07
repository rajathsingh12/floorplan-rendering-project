# Rooftop teaser: Blender pilot and production prompt pack

Status: proposed production plan. The master prompt and all five supplied images were inspected. No Blender scene, integration, preview, or generated footage was created by this planning task.

## 1. Recommended approach

Keep the master prompt's 60-second story and four 15-second acts. For the first version, assemble twelve short shots with deliberate edit points. Give each shot one camera movement. Start with a six-second north-deck pilot before commissioning the remaining footage.

The working chain is:

**Agent with local file access → Blender MCP → editable scene and camera preview → hosted reference-to-video generation → reviewed clips → your edit.**

Blender supplies spatial layout, depth, parallax, occlusion, and camera planning. Hosted generation supplies the finished visual interpretation. It can still change geometry; inspect the result against the approved images. If exact geometry becomes essential, finish and render the Blender scene directly.

Three practical options:

| Approach | Useful for | Tradeoff |
| --- | --- | --- |
| Blender preview plus hosted generation — recommended pilot | Testing the creator's camera-reference workflow with your existing images | Some architectural drift remains possible |
| Animate the approved images directly | A quick teaser with restrained push-ins and small motion | New viewpoints and hidden surfaces are less controlled |
| Complete Blender scene and direct rendering | Consistent geometry throughout a continuous journey | More modeling, materials, lighting, and render work |

No ComfyUI graph is needed for this pilot. A reusable node workflow can follow once the input/output contract works. Hosted model usage remains a separate cost.

## 2. Source hierarchy and corrections to the creative brief

Use the approved masterplan for footprint and zone placement, the isometric image for massing, and the close views for materials and local details. These are visual references, not a surveyed model.

| Supplied image | Verified size | Role |
| --- | --- | --- |
| `docs/image/output/masterplan-approved.png` | 768 × 1376 | Layout authority; do not stretch this portrait plan into a landscape opening frame |
| `docs/image/output/isometric-approved.png` | 1376 × 768 | Overall massing, fitness-bay order, aerial composition |
| `docs/image/output/north-deck-render.png` | 1376 × 768 | Pilot appearance, pool outline, café wings, salon and recovery exteriors |
| `docs/image/output/south-fitness-render.png` | 1376 × 768 | South exterior, track, steel/glass/teak construction |
| `docs/image/output/bali-cafe-render.png` | 5504 × 3072 | Café detail, pendant lights, counter, furniture and planting |

Resolve these issues before treating `TEASER_VIDEO_MASTER_PROMPT.md` as an executable specification:

- **Pool:** the approved images show a semicircular northern water edge connected to a long lap basin. Preserve that shape rather than generating a freestanding rectangular pool.
- **Resolution:** 3840 × 2160 is UHD/4K. Use 1280 × 720 for the pilot and propose 1920 × 1080 for the first assembled master. Upscaling is a separate finishing choice.
- **Camera coverage:** T2 combines descent, pool, café, salon, and recovery in 15 seconds. T4 combines a track pass, an interior visit, and a large aerial ascent. Split these into shots; avoid passing a camera through solid glazing.
- **Continuity:** a previous endpoint image is guidance, not proof of an identical next frame. A one-frame dissolve will not repair changed architecture. Choose a clean cut, occluder, or another composition when needed.
- **Single-call duration:** the currently checked reference-to-video endpoint supports 4–30-second outputs, so the proposed 60-second single generation is not supported by this route.
- **Style block:** the creator's linked guide concerns image/film appearance, not React component libraries. A reusable visual prefix is useful here.
- **Missing viewpoints:** there is no dedicated recovery interior or eye-level east-balcony reference among the supplied five. Plan exterior-only shots and review new view stills before animating them.

The original prompt remains unchanged. This plan replaces its production assumptions for the proposed pilot.

## 3. Reuse the existing layout

The project already has useful conceptual geometry:

- `website-v2/src/data/siteplan.ts`: silhouette and named zone paths in the masterplan's 768 × 1376 pixel space.
- `website-v2/src/components/OrbitMaquette.tsx`: world-space polygons and primitive construction. It draws through Canvas 2D, so it is not a ready-made Blender/GLB scene.
- `website-v2/src/data/zones.ts`: semantic zone definitions. Label anchors are not geometry.

Seed Blender from those outlines; reconcile small SVG/maquette differences against the approved masterplan. Use a consistent conceptual scale and record it. Do not claim that the original 80-foot camera height, overall area, or component dimensions have been measured. A confirmed site dimension can calibrate the model later.

Keep north consistent, preserve the single east balcony, keep the mechanical core excluded and serviceable, and keep the south bays west-to-east as group classes → Pilates → gym. Do not import the MEP cross-out graphic, zone labels, or annotation strokes as architectural objects.

## 4. Proposed 60-second edit

Each row occupies five seconds of the finished edit. Generate a six-second source clip for each, then select five seconds; twelve source clips provide 72 seconds of material for the 60-second edit. Build and approve S03 first. These are editorial segments, not a promise of an invisible continuous take.

| Shot | Final timeline | Single camera action and subject | Main references | Prep needed |
| --- | --- | --- | --- | --- |
| S01 | 00–05 | Gentle oblique aerial descent; whole sanctuary visible | Isometric + masterplan | Full-footprint proxy scene; landscape opening still |
| S02 | 05–10 | Restrained approach toward the north crown | Isometric + north deck | Aerial-to-north composition |
| **S03 pilot** | **10–15** | **Small forward move toward the pool's northern rim** | **North deck + masterplan** | **North-deck blockout and camera match** |
| S04 | 15–20 | Short café slider past pendant lights and counter | Café + north deck | Café proxy and cleared camera path |
| S05 | 20–25 | Short exterior slider past the salon glazing | North deck, salon area | Review a closer salon exterior still |
| S06 | 25–30 | Small approach toward the recovery façade | North deck + isometric | Review new recovery exterior still |
| S07 | 30–35 | Straight southward glide on the east promenade | Masterplan + isometric | New walkway still; core remains screened |
| S08 | 35–40 | Shallow arc around the single curved balcony | Masterplan + isometric | New balcony still; do not invent a second balcony |
| S09 | 40–45 | Small approach toward the south fitness corner | South fitness + isometric | Match southeast exterior composition |
| S10 | 45–50 | Exterior slider revealing the three fitness bays | Isometric + south fitness | Review a three-bay frontal still |
| S11 | 50–55 | Small push toward the gym, viewed through existing glazing | South fitness, gym area | Closer still; camera remains outside glass |
| S12 | 55–60 | Gentle oblique aerial pullback, ending with a one-second hold | Isometric + masterplan | Review twilight aerial still |

For each row, give the agent the shared constraints and style block below, that row's action, its references, and the same preview → review → generation sequence as the pilot. Attach only references useful for that view.

Lighting plan: S01–S03 golden hour; S04–S06 warm twilight; S07–S09 blue hour; S10–S12 blue hour with warm interiors. Keep lighting stable inside each short shot. Prepare coherent twilight stills for later acts; do not expect daylight references to transform consistently without review.

Audio plan: generate the pilot silently. Assemble one continuous sound bed in the edit: breeze/water → quiet café/wellness ambience → restrained fitness energy → optional musical rise. Keep mechanical and human sounds subtle; the visual brief has no people. Add titles, if wanted, during editing.

## 5. Shared visual prefix

Read: the references share pale stone, warm wood, charcoal structure, tropical planting, and soft sunlight with warm practical lights. Keep composition and camera movement outside this prefix.

```text
Photoreal architectural cinematography. Spherical 16:9, rectilinear optics. Warm low-angle sunlight and amber practical lighting against cool ambient fill. Muted palette: ivory, honey, charcoal, moss green, with turquoise accents. Deep focus, near-grainless digital texture, gentle highlight rolloff. Photoreal cinematography, not illustration, not CGI, no glossy render sheen. Location is the same modern-Bali rooftop wellness sanctuary. No people, signage, text overlays, watermarks, or on-screen graphics.
```

Locked: rooftop identity, material palette, clean optics, no people or labels. Dropped: the isometric image's small figures and the portrait masterplan's framing. For blue-hour shots, replace only the lighting fragment with “Cool blue-hour ambient fill against warm amber practical lighting”; keep the other fragments consistent.

Shared spatial constraints: unchanged footprint and zone order; same pool outline; one curved east balcony; screened mechanical exclusion; continuous two-lane terracotta track. Terracotta track surfacing and white lane markings are intentional; red handwritten annotations, paint blocks, and the yellow X are prohibited.

## 6. Prompt A — first hands-on step: Blender preview only

Paste this into the agent after Blender MCP is available. This is a concrete first job, not a request to make the whole film.

```text
Work in /Users/rajaths/experiments/floorplan-rendering-project.
Read AGENTS.md and TEASER_BLENDER_PRODUCTION_PLAN.md. Treat
TEASER_VIDEO_MASTER_PROMPT.md as the creative brief, using the
production corrections in the new plan.

Today, make only the S03 six-second north-deck camera preview.
Use the connected Blender MCP. First inspect its actual tools and
the current Blender scene. Preserve existing work. If the bridge
is unavailable, report that exact prerequisite without pretending
to have created a scene.

Inspect these actual local images:
docs/image/output/masterplan-approved.png
docs/image/output/isometric-approved.png
docs/image/output/north-deck-render.png

Reuse the silhouette and zone geometry in
website-v2/src/data/siteplan.ts and, where useful, the primitives
in website-v2/src/components/OrbitMaquette.tsx. Read those files;
do not modify the website. Keep a consistent conceptual scale
and record assumptions. Do not present dimensions as surveyed.

Create a simple editable scene with the footprint, pool, café wings,
salon/recovery masses, screened core, and surrounding tree proxies.
Only model details needed for the north-deck shot. Preserve the
semicircular north water edge connected to the lap basin. Use real
3D proxy geometry rather than moving a camera over a flat image.

Match the elevated north-deck reference composition as closely as
the proxy allows. Animate one small forward move toward the north
pool rim over six seconds, traveling approximately five percent
of the pool length. Keep focal length constant, verticals straight,
and the northern rim visible. No orbit, wall crossings, or sudden
acceleration. Keep lighting fixed. Use no people or labels.

Use a lightweight local render at 1280x720, 24 fps, frames 1–144.
Save, under a new output/blender-teaser/S03-pool-pilot/ folder:
- scene.blend
- camera-preview.mp4, H.264, six seconds
- frame-001.png, frame-072.png, frame-144.png
- assumptions.md with scale, geometry sources, and known gaps

Check the three stills and preview for framing, collisions,
unexpected roof occlusion, and camera speed. Show the result
and any mismatch before preparing the hosted-generation stage.
Do not overwrite approved images or an existing scene.
No paid model calls, package installs, or Git operations.
```

Review gate A: confirm that the space reads correctly and the movement is useful. A blocky preview is expected; a wrong pool, wrong footprint, or unusable camera path must be corrected here.

## 7. Prompt B — prepare the finished visual anchor

An existing approved image may be sufficient when the camera match is close. Image styling is conditional, not an automatic extra purchase.

```text
Continue only with S03. Compare camera-preview.mp4 and its first
frame with docs/image/output/north-deck-render.png.

Prepare an appearance anchor for this exact shot. If the approved
render's viewpoint is sufficiently close, use a derived 16:9 copy
without stretching, retaining the pool crown and café wings. Keep
the source untouched. Record any crop or padding.

If viewpoint mismatch is substantial, prepare an image-edit request
using the Blender still for composition and the approved north-deck
image for architecture and materials. Use the shared visual prefix.
Preserve the pool outline and named pavilion positions.

Do not submit a paid image edit yet. Show the proposed source files,
their roles, the current compatible model schema and cost estimate.
If an edit is needed, wait for my generation authorization, then
save the result as appearance-anchor.png for review before video.
Do not replace any approved project reference.
```

Review gate B: still-image architecture and viewpoint must be acceptable before animation. For later balcony/recovery shots, this is where missing views are resolved.

## 8. Prompt C — prepare the hosted-video request

Current verified candidate: `bytedance/seedance-2.5/us/reference-to-video` on fal. The schema accepts image/video references and six-second output, with optional audio. It does not expose an output FPS setting; measure the returned file before conforming the edit to 24 fps. Reference mode guides appearance and motion, without strict first-frame binding.

```text
Prepare one S03 video request using the current fal model schema
for bytedance/seedance-2.5/us/reference-to-video.

Upload the approved appearance anchor and the actual six-second
Blender camera-preview.mp4 using the available upload mechanism.
The remote model cannot open my local filesystem paths. Map the
uploaded appearance image to @Image1 and the preview to @Video1.

Request six seconds, 16:9, 720p, task reference, native audio off.
Validate these settings against the live schema. Do not invent
an FPS parameter or silently switch to another generation mode.

Use the shared visual prefix followed by this shot direction:

Use @Image1 as the architecture, material, planting, and lighting
reference. Use @Video1 for the restrained forward camera motion
and framing. Maintain the same rooftop space for the full shot.
Preserve the pool's semicircular north rim and connected lap basin,
the stepped café wings, and the existing pavilion positions.
Finish the simple proxy surfaces in the reference's stone, teak,
glass, and charcoal structure. Keep the small forward movement
continuous, without cuts, zoom, or orbit. Gentle water ripples and
light foliage motion; fixed architecture, furniture, and lighting.
No people, added amenities, floating objects, handwritten marks,
labels, logos, or watermarks.

Show the exact reference mapping, settings, prompt, and current
estimated total cost, including the input-video charge if applicable.
Wait for my explicit generation authorization and spend limit.
Do not submit or automatically retry a paid job yet.
```

After authorization, the agent should submit one job, monitor its actual state, save `generated-v01.mp4`, measure duration/resolution/FPS, and extract opening/middle/ending frames. A rejected result should lead to one identified correction and a new proposed request, not uncontrolled retries.

Review gate C: look for bending posts, changing pool edges, duplicated loungers, shifting pavilion positions, camera wobble, and frozen or excessive environmental motion. If geometry repeatedly drifts, reduce the move or use a finished Blender render for that shot.

## 9. After the pilot

Once the pilot is accepted, create the other shot previews from one shared scene and prepare missing view stills. Keep each shot in its own folder and record its references, prompt, settings, actual job ID, cost where reported, and accepted take. Exclude credentials and temporary signed URLs from saved reports.

For your edit, choose five usable seconds per shot, keep S12's final hold, use deliberate cuts, match exposure/white balance between neighboring clips, and lay down the continuous sound bed. Finish at 1920 × 1080, 16:9, 24 fps after inspecting and conforming source frame rates. At 24 fps a 60-second timeline is 1,440 frames; branding should fit within it if the duration must stay exactly one minute.

Do not claim a seamless join until it has been inspected. If you later want a true uninterrupted take, that becomes a separate camera and geometry task in the finished Blender scene.

## 10. Planning time and costs

These are working-time estimates, assuming the agent-to-Blender connection already works, conceptual rather than surveyed geometry is acceptable, and reviews are reasonably quick:

| Milestone | Rough effort |
| --- | --- |
| First north-deck blockout, preview, and one reviewed video test | 2–4 hours, plus provider queue time |
| Remaining shot preparation and a usable 60-second rough cut | 1–2 working days |
| Additional views, iterations, audio, and a polished edit | 2–5 working days overall |

First-time setup, architectural revisions, and detailed modeling can add time. These are estimates, not timed results from this project. Measure the pilot's actual effort and accepted-take cost before budgeting twelve shots.

Direct fal API usage is pay as you go; it does not remove inference costs. The reference-video duration contributes to current model pricing, so price the actual uploaded preview and output together. Obtain a fresh quote for the single pilot before approving a full batch.

## Sources and inspection notes

- Local creative brief: `TEASER_VIDEO_MASTER_PROMPT.md`; all five supplied images inspected visually and dimensions checked.
- Local geometry: `website-v2/src/data/siteplan.ts`, `website-v2/src/components/OrbitMaquette.tsx`, `website-v2/src/data/zones.ts`. `DESIGN.md` describes the rooftop as unmeasured. No ready-made Blender/GLB scene was found in the project inventory.
- [Creator's written Blender workflow](https://claude-and-blender.vercel.app/).
- [Creator's visual style-block guide](https://style-block-prompt.vercel.app/).
- [fal US reference-to-video schema](https://fal.ai/models/bytedance/seedance-2.5/us/reference-to-video/api) and [model pricing](https://fal.ai/models/bytedance/seedance-2.5/us/reference-to-video). Recheck at execution.
- [fal image-to-video schema](https://fal.ai/models/bytedance/seedance-2.5/us/image-to-video/api): a distinct mode with start/end-image inputs.
- [fal MCP connection and upload tools](https://fal.ai/mcp).
- [fal direct API billing FAQ](https://fal.ai/docs/documentation/model-apis/faq).

This task adds only this plan. The existing master prompt, approved images, website, and current asset changes are preserved. `docs/todo.md` and `docs/pending-test.md` do not exist in this project; no implementation task status was changed.
