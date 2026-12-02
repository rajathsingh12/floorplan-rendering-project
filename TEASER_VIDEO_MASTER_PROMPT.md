# Master Teaser Video — 60-Second Cinematic Journey

> **Purpose:** Comprehensive 1-minute architectural teaser video showcasing the entire 20,000 sq. ft. Bali wellness sanctuary through one continuous cinematic camera journey. Designed for investor pitch hero section, social media teasers, and website homepage autoplay.

> **Production Strategy:** Generate as **4 sequential 15-second segments** (MiniMax H3 max duration) with matched camera motion endpoints for seamless stitching, OR use as master reference prompt for future Blender MCP + Seedance 2.5 continuous flythrough workflow.

---

## Master Teaser Structure (60 Seconds Total)

| Segment |      Duration      |                    Camera Journey                    |                      Zones Revealed                       |           Lighting Transition            |
|---------|--------------------|------------------------------------------------------|-----------------------------------------------------------|------------------------------------------|
| **T1**      | 0:00–0:15 (15 sec) | High aerial descent → spiral approach to north crown | Masterplan overview → North Pool & Café entrance          | Golden hour → warm twilight              |
| **T2**      | 0:15–0:30 (15 sec) | Pool deck glide → salon pass → east promenade drift  | Pool foreground → Café left → Salon → Recovery Suite      | Warm twilight → blue hour transition     |
| **T3**      | 0:30–0:45 (15 sec) | East boardwalk → curve around to south fitness block | Recovery Suite → East balcony → Track & Gym exterior      | Blue hour → interior warm glow reveal    |
| **T4**      | 0:45–1:00 (15 sec) | Track orbit → gym interior peek → final aerial pullout | Track foreground → Gym/Pilates/Classes → Full sanctuary overview | Interior warm glow → twilight aerial finale |

**Audio Arc:** Gradual build from serene ambient (water, breeze, birds) → café & wellness sounds → energetic fitness atmosphere → triumphant orchestral swell with full ambient mix for finale.

---

## Segment T1: Aerial Descent & North Crown Approach (0:00–0:15)

**Reference Images:**
1. `docs/image/output/masterplan-approved.png` (overall spatial layout anchor)
2. `docs/image/output/isometric-approved.png` (3D massing reference)
3. `docs/image/output/north-deck-render.png` (Pool & Café target destination)

**Reference Videos:** None (opening segment)

**Reference Audio:** Optional: Ambient Bali soundscape intro (soft breeze, distant tropical birds, water trickling)

**Camera Motion Specs:**
- **Start:** 80 feet above rooftop center, 70-degree downward angle, facing north
- **Motion:** Slow descent to 45 feet + gentle 25-degree clockwise spiral rotation
- **End:** 45 feet above south edge of North Deck Pool, 45-degree angle, facing north toward semicircular crown
- **Speed:** Smooth cinematic descent (architectural drone style, ~2.3 feet/sec vertical drop)

**Prompt:**
```text
Generate a 15-second cinematic aerial establishing shot opening the investor teaser for a 20,000 sq. ft. luxury Bali wellness sanctuary rooftop. Camera starts 80 feet directly above the rooftop's center at a 70-degree downward angle facing north, capturing the full building silhouette in one frame: the stepped Art Deco north crown with semicircular dome (Pool and Café), the curved eastern balcony, the central screened utility core with tall dark-teak louvers and lush vertical green walls, and the south three-bay glass fitness pavilion wrapped by the continuous terracotta perimeter Running Track.

The camera slowly descends in a smooth 25-degree clockwise spiral to 45 feet altitude, gradually shifting focus from the full masterplan overview to the North Deck as the hero destination. By second 15, the camera hovers 45 feet above the southern edge of the rectangular turquoise Pool looking north toward the iconic semicircular crown, perfectly framing the Pool's travertine coping, flanking Bali Café pergola wings with glowing woven rattan pendants, and the glass-fronted Luxury Salon tucked into the northwest corner.

Maintain exact photorealistic materials and spatial layout from reference images: warm teakwood decking, honed travertine limestone, dark charcoal steel pergola beams, frameless glass pavilions, lush tropical planters (palms, monstera, frangipani), terracotta-red EPDM Running Track, and the turquoise Pool with underwater LED lighting. The surrounding urban tree canopy frames the building silhouette.

Lighting: Golden-hour late afternoon sunlight transitioning smoothly into warm twilight. Natural sunlight from the west illuminates travertine surfaces and casts soft realistic shadows from palm fronds and pergola slats. Interior zones (Café pergolas, Salon, Gym) begin glowing softly with warm 2700K architectural lighting as the camera descends, contrasting beautifully against the golden sky transitioning to soft amber-pink sunset tones.

Environmental motion: Gentle palm fronds and tropical foliage swaying throughout rooftop in evening breeze, water ripples on Pool surface catching ambient light, soft fabric movement on Café lounge cushions and umbrellas, woven rattan pendant lights swaying gently. No human figures. Camera motion is ultra-smooth stabilized cinematic drone descent with gentle spiral rotation.

Audio: Native generation of serene opening ambient soundscape—soft tropical breeze sweeping across rooftop, distant tranquil water sounds (pool fountain, trickling), far-off tropical birdsong, faint city ambience below. Gradual subtle audio transition as camera descends: water sounds and café ambience (distant low conversation murmur, soft pendant light creaking) grow slightly more present by second 15. No music yet.

Style: Award-winning cinematic architectural visualization in the style of luxury resort promotional films (Aman Resorts / Six Senses), shot on cinema-grade stabilized drone in 2K resolution, ultra-realistic materials and lighting, serene golden-hour luxury atmosphere with smooth color grading. No text overlays, no watermarks, no distortion.
```

**Output Settings:**
- Duration: **15 seconds**
- Resolution: **2K** (3840×2160)
- Frame Rate: **24fps** (cinematic)
- Audio: Native ambient generation enabled
- Final Frame Export: Save last frame as `T1-endpoint.png` for T2 reference

---

## Segment T2: Pool Deck Glide → Salon → East Promenade (0:15–0:30)

**Reference Images:**
1. `T1-endpoint.png` (ending frame from T1 — ensures camera position continuity)
2. `docs/image/output/north-deck-render.png` (Pool, Café, Salon eye-level anchor)
3. Detail crop: Salon glass entrance + Recovery Suite teak facade

**Reference Videos:** `T1-aerial-descent.mp4` (use final 2 seconds as motion continuity reference)

**Reference Audio:** Continuation of T1 ambient mix + café sounds layer

**Camera Motion Specs:**
- **Start:** 45 feet above Pool south edge, 45-degree angle facing north (matches T1 endpoint exactly)
- **Motion:** Smooth descent to eye-level (6 feet) + forward dolly north across Pool deck → gentle left pan + lateral glide west past Café left wing → smooth right arc northeast toward Salon glass entrance → continue gliding east along north perimeter toward Recovery Suite
- **End:** 6 feet altitude, eye-level position on East Promenade teak boardwalk facing east toward Recovery Suite, framing the curved eastern balcony in background
- **Speed:** Fluid architectural glide (~3 feet/sec horizontal travel)

**Prompt:**
```text
Generate a 15-second cinematic eye-level glide continuing seamlessly from the previous aerial approach (reference T1 endpoint frame). Camera smoothly descends from 45 feet to human eye-level (6 feet) while gliding forward north across the Pool deck, revealing the rectangular turquoise Pool's travertine coping, submerged entry steps, and minimalist Bali teak sun loungers in intimate detail.

The camera gently pans left and glides laterally west, passing through the open-air Bali Café terrace on the left wing: slatted-teak pergola beams overhead with hanging woven rattan pendant lights glowing at 2700K, travertine espresso bar counters, warm rattan-and-wood lounge seating, and lush tropical planters integrated into café edges. Golden-hour sunlight filters through pergola slats casting elegant striped shadows on travertine floor.

The camera then smoothly arcs right (northeast) and continues gliding east along the north perimeter, passing the floor-to-ceiling glass entrance of the Luxury Salon tucked into the northwest corner—warm backlit interior lighting reveals arched brass mirrors and travertine styling stations inside. The camera continues its fluid eastward glide along the north edge, arriving at the East Promenade teak boardwalk by second 15, perfectly framing the warm timber-slatted facade of the Recovery Suite and the lush tropical boardwalk extending toward the curved eastern balcony in the background.

Maintain exact photorealistic materials from reference images: honed travertine flooring, warm teakwood decking and pergola beams, clear turquoise pool water with gentle ripples, dark charcoal steel structural elements, frameless glass salon entrance, woven rattan pendant lights, lush tropical planters (palms, monstera, frangipani), and the warm timber-slatted Recovery Suite facade.

Lighting: Warm twilight transitioning smoothly into blue hour. Golden-hour natural light still illuminates pool water and travertine surfaces from the west, while interior architectural lighting (2700K pendants, salon interior glow, recovery suite warm slat-filtered light) grows increasingly prominent. Sky transitions from warm amber-pink sunset tones to soft lavender-blue twilight.

Environmental motion: Water ripples on Pool surface reflecting surrounding lights, palm fronds and tropical foliage swaying gently throughout, woven rattan pendant lights swaying in café breeze, soft fabric movement on café lounge cushions and salon cape fabrics visible through glass, tropical planters along boardwalk moving subtly. No human figures. Camera motion is ultra-smooth eye-level gimbal glide with gentle pan and arc.

Audio: Native generation layering café and wellness soundscape—water lapping gently in Pool (foreground seconds 0–5), espresso machine soft hissing and low café conversation murmur (mid-ground seconds 5–10), gentle tropical breeze rustling palm leaves and timber slats, soft salon interior ambience (fabric rustle, distant soft instrumental music) as camera passes glass entrance (seconds 10–12), transitioning to Recovery Suite and East Promenade serene wellness sounds (tropical birds, water fountain trickle, teak boardwalk subtle creaking) by second 15. Gradual ambient build, no prominent music yet.

Style: Photorealistic architectural eye-level cinematography in the style of luxury resort walkthroughs (Four Seasons / Alila editorial films), fluid gimbal movement, natural depth of field with foreground elements sharp and distant zones softly blurred, warm inviting twilight atmosphere. No text, no watermarks, no distortion, vertical lines perfectly straight.
```

**Output Settings:**
- Duration: **15 seconds**
- Resolution: **2K** (3840×2160)
- Frame Rate: **24fps**
- Audio: Native ambient generation (layered soundscape)
- Final Frame Export: Save last frame as `T2-endpoint.png` for T3 reference

---

## Segment T3: East Promenade → South Fitness Block Reveal (0:30–0:45)

**Reference Images:**
1. `T2-endpoint.png` (ending frame from T2 — Recovery Suite boardwalk position)
2. Detail crop: Curved eastern balcony with tropical palms and urban treetop views
3. `docs/image/output/south-fitness-render.png` (South Fitness Block target destination)

**Reference Videos:** `T2-pool-deck-glide.mp4` (use final 2 seconds as motion continuity)

**Reference Audio:** Continuation of T2 wellness ambient + fitness energy intro layer

**Camera Motion Specs:**
- **Start:** Eye-level (6 feet) on East Promenade boardwalk facing east toward Recovery Suite (matches T2 endpoint)
- **Motion:** Continue drifting south along teak boardwalk → smooth right curve following the semicircular eastern balcony → gradual descent to 5 feet + right pan transition to face southwest → reveal South Fitness Block and Perimeter Track as camera approaches southeast corner
- **End:** 5 feet altitude, positioned on southeast corner of Perimeter Track facing west-northwest, framing the terracotta track foreground and glass fitness pavilion midground with gym interior visible through glass
- **Speed:** Steady architectural drift (~3.5 feet/sec)

**Prompt:**
```text
Generate a 15-second cinematic transitional glide continuing seamlessly from the East Promenade boardwalk (reference T2 endpoint frame). Camera continues drifting smoothly southward along the warm teak boardwalk, with the tall vertical dark-teak louver screens and lush tropical living walls on the left (concealing the central mechanical core) and the curved semicircular eastern balcony on the right overlooking dense green urban treetops and distant skyline.

As the camera glides south, the Recovery Suite's warm timber-slatted facade remains visible in the left periphery, with soft 2700K interior glow filtering through horizontal slats. The boardwalk is flanked by lush tropical planters (palms, monstera, bird of paradise, frangipani) and smooth river-stone landscaping, with low LED bollard lights illuminating the teak decking edges.

By second 7, the camera smoothly curves right (west) following the natural arc of the semicircular eastern balcony, gradually descending from 6 feet to 5 feet while panning right to face southwest. The South Fitness Block comes into view: the continuous terracotta-red EPDM Perimeter Running Track wrapping around the outer edge of the south rectangular slab, with the striking tropical-modern glass-walled fitness pavilion nestled inside the track loop. The camera arrives at the southeast corner of the track by second 15, perfectly framing the two-lane cushioned track surface in sharp foreground and the glass fitness pavilion in midground—floor-to-ceiling frameless glass walls reveal the high-end Gym interior with matte-black power racks, charcoal rubber flooring, and warm recessed linear LED lighting glowing dramatically inside.

Maintain exact photorealistic materials from reference images: warm teakwood boardwalk decking, tall vertical dark-teak privacy louvers, lush tropical green living walls, smooth river stones, minimalist glass balustrade along eastern balcony edge, terracotta-red EPDM track surface with white lane markings, dark charcoal steel fitness pavilion beams, overhanging teakwood louvered eaves, frameless glass walls, and gym interior elements visible through glass (matte-black equipment, charcoal flooring, warm LED strips).

Lighting: Blue hour twilight fully established. Cool ambient sky tones (soft lavender-blue transitioning to deeper indigo) provide natural backlight, while warm 2700K interior architectural lighting from the Recovery Suite (left), Gym, Pilates, and Group Classes studios (ahead) creates dramatic contrast. The fitness pavilion interior glows warmly with recessed linear LED strips, casting inviting golden light through frameless glass walls. Low LED bollard lights illuminate track edges and boardwalk.

Environmental motion: Palm fronds and tropical living wall foliage swaying gently in evening breeze, soft fabric movement on outdoor lounge cushions on eastern balcony, faint reflections of twilight sky and swaying greenery in fitness pavilion glass walls. No human figures. Camera motion is smooth drifting dolly with gentle curve and pan transition, shot on cinema-grade gimbal.

Audio: Native generation transitioning from wellness to energetic fitness soundscape—tropical breeze and foliage rustling (seconds 0–5), distant tropical birdsong and water fountain trickle fading gradually, soft footsteps on EPDM track surface emerging (seconds 6–10), low distant gym equipment sounds (matte-black weight plates settling, barbell collars clinking) and controlled breathing growing subtly present (seconds 10–15) as camera approaches fitness pavilion. Optional soft upbeat instrumental fitness music intro (very low volume ~5% mix) beginning at second 12. Smooth ambient transition building energy.

Style: Photorealistic architectural transitional cinematography maintaining luxury resort visual language while gradually introducing athletic wellness energy, fluid camera drift with natural curve and pan, natural depth of field with track foreground sharp and gym interior midground in focus, twilight atmosphere with dramatic warm interior lighting contrast. No text, no watermarks, no distortion.
```

**Output Settings:**
- Duration: **15 seconds**
- Resolution: **2K** (3840×2160)
- Frame Rate: **24fps**
- Audio: Native ambient generation (transitional energy build)
- Final Frame Export: Save last frame as `T3-endpoint.png` for T4 reference

---

## Segment T4: Track Orbit → Gym Peek → Aerial Finale (0:45–1:00)

**Reference Images:**
1. `T3-endpoint.png` (ending frame from T3 — southeast track corner position)
2. `docs/image/output/south-fitness-render.png` (South Fitness Block detailed anchor)
3. `docs/image/output/isometric-approved.png` (final aerial pullout reference)

**Reference Videos:**
1. `T3-east-promenade-transition.mp4` (use final 2 seconds as motion continuity)
2. Optional: `V07-gym-interior-strength-zone.mp4` (if available, for gym interior motion reference)

**Reference Audio:** Continuation of T3 fitness energy + triumphant orchestral finale layer

**Camera Motion Specs:**
- **Start:** 5 feet altitude, southeast track corner facing west-northwest toward gym (matches T3 endpoint)
- **Motion:** Smooth left lateral glide along track outer edge (5 seconds) → gentle right curve inward + slow push through glass wall into gym interior peek (3 seconds) → smooth pullback and rapid ascent to 60 feet (4 seconds) → final 25-degree counterclockwise spiral rising to 80 feet (3 seconds)
- **End:** 80 feet above rooftop center, 65-degree downward angle, capturing full sanctuary overview with all zones illuminated in twilight
- **Speed:** Gradual acceleration from architectural glide to dynamic finale (~2 feet/sec → 6 feet/sec vertical ascent)

**Prompt:**
```text
Generate a 15-second cinematic finale continuing seamlessly from the southeast track corner position (reference T3 endpoint frame), building energy toward a triumphant aerial pullout revealing the entire illuminated sanctuary at twilight.

Seconds 0–5: Camera glides smoothly left (west) along the outer edge of the continuous terracotta-red EPDM Perimeter Running Track, maintaining eye-level 5-foot altitude. The two-lane cushioned track surface with crisp white lane markings fills the foreground, while the glass-walled fitness pavilion glides past in midground: first the high-end Gym bay (right) with matte-black power racks and warm LED lighting glowing through glass, then the Reformer Pilates studio (center) with neat rows of wooden reformers, and finally the Group Classes studio (left) with open timber flooring—all three bays visible through floor-to-ceiling frameless glass walls. Sleek glass perimeter railings on the right overlook lush green treetops below.

Seconds 5–8: The camera gently curves right (inward toward pavilion) and slowly pushes through the frameless glass wall into the Gym interior, offering an intimate 3-second peek inside: matte-black power rack cluster prominently framed, knurled chrome Olympic barbells racked, charcoal rubber flooring with subtle texture, fluted warm teakwood accent walls, and warm 2700K recessed linear LED strips creating dramatic interior lighting. The camera hovers briefly inside, capturing the luxurious strength training atmosphere.

Seconds 8–12: The camera smoothly pulls back out through the glass wall and immediately begins a dynamic ascent—rising rapidly from 5 feet to 60 feet in 4 seconds while maintaining southwest-facing angle. As the camera ascends, the full South Fitness Block layout is revealed: the continuous terracotta track loop wrapping around all three glass fitness bays, the tall tropical living wall and slatted teak screen concealing the mechanical core in the background, and the North Deck zones (Pool, Café, Salon) coming back into view in the distance, all glowing warmly with interior lighting against the deep twilight sky.

Seconds 12–15: Final aerial spiral—camera continues ascending from 60 feet to 80 feet while executing a smooth 25-degree counterclockwise spiral rotation, ending at 80 feet directly above the rooftop center with a 65-degree downward angle. The final frame captures the complete sanctuary in one triumphant aerial overview: the illuminated stepped Art Deco north crown with shimmering turquoise Pool and glowing Café pergolas, the curved eastern balcony promenade, the central screened utility core blending seamlessly with tropical living walls, and the south glass fitness pavilion wrapped by the terracotta track—all zones warmly lit against the deep indigo twilight sky with the surrounding urban tree canopy framing the building silhouette. A visual culmination of the entire 60-second journey.

Maintain exact photorealistic materials from reference images throughout: terracotta EPDM track, glass balustrades, dark charcoal steel beams, teakwood louvered eaves, frameless glass walls, matte-black gym equipment, charcoal rubber flooring, wooden reformers, timber studio floors, warm teakwood accents, travertine pool coping, tropical planters, and all warm 2700K architectural lighting.

Lighting: Deep blue hour twilight fully established (rich indigo sky with faint purple-pink horizon glow). All interior zones dramatically illuminated with warm 2700K architectural lighting: gym/pilates/classes studios glow through glass, café pergola pendant lights, pool underwater LEDs shimmer turquoise, salon interior radiates warm golden tones, recovery suite slats filter soft light. Low LED bollard lights illuminate track edges, boardwalks, and perimeter. Twilight atmosphere with maximum warm/cool contrast creating cinematic drama.

Environmental motion: Track-level (seconds 0–5): palm fronds swaying, faint reflections in glass walls. Gym interior peek (seconds 5–8): subtle dust particles in LED light beams, faint fabric movement on gym towels. Aerial ascent (seconds 8–15): full rooftop environmental motion visible—pool water ripples, café pendant lights swaying, tropical foliage throughout rooftop moving gently in evening breeze, fabric movement on lounge cushions. No human figures. Camera motion accelerates smoothly from architectural glide to dynamic ascending spiral finale.

Audio: Native generation building to triumphant finale—track footsteps and gym equipment sounds (seconds 0–5), controlled breathing and low weight clinks intensifying slightly during gym interior peek (seconds 5–8), then gradual crossfade during ascent (seconds 8–12) to full immersive sanctuary ambient mix: pool water lapping, café conversation and laughter, tropical breeze sweeping across rooftop, distant upbeat fitness music, tropical birdsong—all blending into rich soundscape. Triumphant orchestral swell (optional, seconds 12–15) or uplifting instrumental music rising to emphasize aerial finale reveal. Audio mix peaks at second 15 with full sanctuary atmosphere.

Style: Cinematic architectural finale in the style of award-winning luxury resort promotional films (Aman / Six Senses / Four Seasons hero trailers), dynamic camera acceleration from intimate eye-level to triumphant aerial overview, dramatic twilight lighting with maximum warm interior / cool sky contrast, smooth gimbal-to-drone transition, rich color grading emphasizing deep twilight blues and warm golden interior tones. No text overlays, no watermarks, no distortion. Final frame holds for 1 second as natural endpoint.
```

**Output Settings:**
- Duration: **15 seconds**
- Resolution: **2K** (3840×2160)
- Frame Rate: **24fps**
- Audio: Native ambient generation + orchestral finale layer
- Final Frame: Hold for 1 second, suitable for fade-to-black or logo reveal

---

## Post-Production Stitching Guide

### Seamless 60-Second Assembly

1. **Import Segments in Order:**
   - `T1-aerial-descent.mp4` (0:00–0:15)
   - `T2-pool-deck-glide.mp4` (0:15–0:30)
   - `T3-east-promenade-transition.mp4` (0:30–0:45)
   - `T4-track-orbit-finale.mp4` (0:45–1:00)

2. **Transition Matching:**
   - Each segment's starting frame was generated referencing the previous segment's ending frame (`T1-endpoint.png`, `T2-endpoint.png`, `T3-endpoint.png`)
   - Apply **1-frame cross-dissolve** (0.04 sec at 24fps) between segments for imperceptible stitching, OR
   - Use **direct cuts** if camera positions match perfectly (verify endpoint frame alignment first)

3. **Color Grade Continuity:**
   - Apply unified color grade preset across all 4 segments to ensure seamless lighting transitions (golden hour → twilight → blue hour → deep twilight)
   - Match white balance and saturation levels at segment boundaries
   - Suggested LUT: "Cinematic Warm Twilight" or custom curve (lift shadows +5%, warm highlights +2700K tint)

4. **Audio Continuity:**
   - Each segment's native audio was designed to transition smoothly (ambient intro → café layer → fitness energy → orchestral finale)
   - Apply gentle **audio crossfade** (0.5 sec) at segment boundaries to blend soundscapes
   - Optional: Replace native audio with single high-fidelity ambient track + orchestral score for maximum polish

5. **Final Polish:**
   - Add subtle **motion blur** if segments feel too sharp (2.5° shutter angle simulation)
   - Apply gentle **film grain overlay** (optional, 2-3% opacity) for cinematic texture
   - Render final 60-second teaser as **H.264 MP4** at 2K (3840×2160), 24fps, 15-20 Mbps bitrate

### Title Card & Branding Integration (Optional)

**Opening (0:00–0:03):**
- Fade in from black with text overlay: "A Sanctuary in the Sky"
- Subtitle: "20,000 sq. ft. Bali Wellness Retreat"
- Typography: `Cormorant Garamond` or `Playfair Display`, white text with subtle shadow

**Closing (0:57–1:00):**
- Text overlay fade in at second 57 (over final aerial shot): "₹5-6 Crore Investment Opportunity"
- Logo reveal at second 59 (corner or center): Your company logo + "Schedule Site Survey" CTA
- Fade to black at 1:00 with logo hold for 2 additional seconds

---

## Alternative: Blender MCP Continuous Flythrough (Future Workflow)

If you later set up **Blender MCP + Seedance 2.5** per the `claude-and-blender.vercel.app` workflow, use this master teaser prompt as the **single continuous camera path script** for Claude to build in Blender. The 4-segment structure above translates directly to Blender camera keyframes:

**Blender Camera Keyframes:**
- Keyframe 0 (0:00): Start position from T1
- Keyframe 360 (0:15): T1 endpoint → T2 start
- Keyframe 720 (0:30): T2 endpoint → T3 start
- Keyframe 1080 (0:45): T3 endpoint → T4 start
- Keyframe 1440 (1:00): T4 final aerial position

Export the 60-second Blender camera flythrough as a single greybox MP4, then process through Seedance 2.5 anchored to your approved 2K static renders (`masterplan-approved.png`, `isometric-approved.png`, `north-deck-render.png`, `south-fitness-render.png`) for one seamless photorealistic video with zero stitching required.

---

## Regarding the Style Block Prompt Skill

**Q: Is `style-block-prompt.vercel.app` useful for this project?**

**A: Yes, but only if you're building the scrolling pitch website (`website-v2/`) with heavy custom styling and need a systematic way to manage design tokens and component variants.**

### What It Does:
The Style Block Prompt skill helps generate and maintain consistent UI component libraries by:
- Defining reusable style blocks (color systems, typography scales, spacing tokens, component variants)
- Generating React/Vue/Svelte components with locked-in design system values
- Ensuring visual consistency across a multi-page web app

### When to Use It (For Your Project):
✅ **Use it when building `website-v2/`** if you:
- Need to generate 20+ custom React components (chapter sections, interactive HUD, mini-map, floorplan toggles, metric grids)
- Want to systematically enforce your Bali color palette (`--bg-travertine`, `--accent-brass`, `--accent-terracotta`, etc.) across all components
- Plan to build reusable component variants (e.g., multiple zone card layouts, stat tile variations)

❌ **Skip it for now** if you:
- Are only generating the architectural video renders (you're doing this first)
- Plan to use a pre-built template or framework for the website (the skill is overkill for template customization)
- Have a simple static site with <10 components (manual styling is faster)

### My Recommendation:
**Install it later** (after you've generated and approved the video renders). When you're ready to build the scrolling pitch website and want systematic design token management, run:

```bash
npx skills add style-block-prompt
```

Then use it to generate the core `website-v2/` component library with your DESIGN.md tokens baked in.

---

**You now have:**
1. ✅ 10 individual 8-second zone intro clips (`VIDEO_GENERATION_PROMPTS.md`)
2. ✅ 1 master 60-second teaser (4×15-sec segments with stitching guide, this file)
3. 📋 Style Block Prompt skill recommendation (install when building website)

**Next step:** Generate the 4 teaser segments sequentially using MiniMax H3, then stitch them together following the post-production guide above.
