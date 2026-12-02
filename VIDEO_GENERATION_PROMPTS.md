# Video Generation Prompts — Rooftop Sanctuary Zone Intros

> **Purpose:** MiniMax H3 video generation prompts for 8-second cinematic intro clips showcasing each major zone of the 20,000 sq. ft. Bali wellness sanctuary. Each prompt references approved static renders to ensure spatial consistency and uses native audio-visual synchronization for immersive investor pitch integration.

> **Target Model:** MiniMax H3 (supports 4–15 sec, 768P/768P, up to 9 reference images + 3 reference videos + 3 audio tracks per generation, native audio generation, video editing, motion transfer)

---

## Model Configuration & Best Practices

### MiniMax H3 Capabilities
- **Generation Duration:** 4–15 seconds (we target **8 seconds** for web-optimized loading and scroll-triggered playback)
- **Resolution:** 768P (web-optimized)
- **Reference Inputs Per Clip:**
  - Up to **9 reference images** (use approved static renders + detail shots)
  - Up to **3 reference videos** (optional: use earlier generated clips for motion continuity)
  - Up to **3 reference audio tracks** (ambient Bali soundscapes: water, tropical birds, soft wind chimes)
  - Total footage references: **12 max** (first + last frames for motion control)
- **Native Audio:** Generate synchronized environmental sound (water ripples, distant conversations, equipment movement) unless separate audio track is provided

### Production Guidelines
1. **Spatial Anchoring:** Every video prompt must reference at least **2 approved static renders** from `docs/image/output/` to lock camera angle, materials, lighting, and architectural geometry
2. **Camera Movement:** Slow, deliberate dolly/orbit moves only (15–25% frame travel over 8 sec) — fast motion causes AI video artifacts in dense environments like gyms
3. **Motion Hierarchy:** Prioritize environmental motion (water ripples, fabric sway, foliage breeze) over hard-surface motion (machines, furniture) to minimize temporal coherence breaks
4. **Lighting Consistency:** All clips use **golden-hour/blue-hour twilight blend** (warm 2700K interior + cool 5500K ambient sky) matching the approved static renders
5. **Audio Strategy:** Request **native ambient soundscape generation** (water, tropical ambience, distant music) rather than silence; add separate high-fidelity audio in post-production if needed

---

## Video Clip Inventory & Reference Map

| Clip ID |              Zone Name              | Duration |  Resolution  |                    Primary Reference Images                     |               Camera Motion                |                   Audio Profile                    |
|---------|-------------------------------------|----------|--------------|------------------------------------------------------------------|--------------------------------------------|----------------------------------------------------|
| **V01**     |     **Masterplan Aerial Reveal**        |   8 sec  | 768P (hero)    | `masterplan-approved.png` + `isometric-approved.png`             | Slow descent + gentle northeast orbit      | Ambient rooftop breeze, distant city hum           |
| **V02**     | **North Deck — Pool & Café Entrance**   |   8 sec  |     768P     | `north-deck-render.png` + detail crop (pool water close-up)      | Forward dolly toward pool, slight rise     | Water lapping, woven pendant lights creaking       |
| **V03**     |      **Bali Café — Left Pergola**       |   8 sec  |     768P     | `north-deck-render.png` (left café wing crop)                    | Lateral slide left-to-right across tables  | Espresso machine hiss, low conversation murmur     |
| **V04**     |   **Luxury Salon — Glass Pavilion**     |   8 sec  |     768P     | `north-deck-render.png` (salon glass entry crop)                 | Slow push through glass doors              | Soft instrumental music, fabric rustle             |
| **V05**     | **Recovery Suite — East Promenade**     |   8 sec  |     768P     | `north-deck-render.png` (right recovery wing) + palm foliage     | Drift along teak boardwalk, gentle pan     | Tropical birds, water fountain trickle             |
| **V06**     | **South Fitness — Perimeter Sky Track** |   8 sec  |     768P     | `south-fitness-render.png` (track foreground)                    | Track-following lateral dolly              | Footsteps on cushioned surface, breeze through gym |
| **V07**     |   **Gym Interior — Strength Zone**      |   8 sec  |     768P     | `south-fitness-render.png` (gym bay right side)                  | Slow orbit around power rack cluster       | Low equipment clinks, controlled breathing         |
| **V08**     | **Pilates Studio — Reformer Rows**      |   8 sec  |     768P     | `south-fitness-render.png` (center Pilates bay)                  | Gentle forward dolly down reformer aisle   | Reformer carriage slides, instructor voice (soft)  |
| **V09**     | **Group Classes — Open Floor**          |   8 sec  |     768P     | `south-fitness-render.png` (left group class bay)                | Slow lateral pan across timber floor       | Upbeat music (muted), mat placement sounds         |
| **V10**     |   **Twilight Sanctuary Overview**       |   8 sec  | 768P (closer)  | `isometric-approved.png` + `north-deck-render.png` (pool lit up) | High aerial slow spiral descent            | Full ambient mix: water, café chatter, music blend |

---

## Detailed Video Prompts (Copy-Paste Ready for MiniMax H3)

### V01: Masterplan Aerial Reveal (Hero Intro)

**Reference Images:**
1. `docs/image/output/masterplan-approved.png` (primary spatial anchor)
2. `docs/image/output/isometric-approved.png` (3D massing reference)

**Reference Audio:** Optional: Ambient rooftop breeze with distant urban soundscape

**Prompt:**
```text
Generate an 8-second cinematic aerial establishing shot of the exact 20,000 sq. ft. rooftop wellness sanctuary layout shown in the reference images. Camera starts 60 feet above the south rectangular fitness block looking north, then slowly descends to 35 feet while gently orbiting 15 degrees northeast to reveal the full building silhouette: the stepped Art Deco north crown with semicircular dome (Pool and Café wings), the curved eastern balcony promenade, the central screened utility core with tall dark-teak louvers and lush vertical green walls, and the south three-bay glass fitness pavilion wrapped by the continuous terracotta perimeter Running Track.

Maintain the exact photorealistic Bali resort materials from the reference images: warm teakwood decking, honed travertine limestone, dark charcoal steel beams, frameless glass walls, and dense tropical planters (palms, monstera, frangipani). The turquoise Pool at the north crown glows softly with underwater LED lighting. Warm 2700K pendant lights and linear strips illuminate the Café pergolas, Salon glass entrance, and Gym interiors, contrasting beautifully against the cool twilight sky (blue hour transitioning to golden-hour warm tones).

Lighting: Late golden-hour twilight where natural ambient light from the west highlights travertine stone surfaces and greenery, while interior architectural lighting glows warmly. Realistic soft shadows across the rooftop cast by pergola slats and palm fronds swaying gently in a subtle evening breeze.

Environmental motion: Gentle palm fronds and tropical foliage swaying, faint water ripples in the Pool reflecting surrounding lights, soft fabric movement on Café lounge cushions and umbrellas. No human figures. Camera motion is slow, smooth, and architecturally precise—shot on a cinema-grade stabilized drone in 768P resolution.

Audio: Native generation of ambient rooftop evening soundscape—gentle breeze, distant city hum, faint tropical birdsong, soft water lapping in the pool. No music.

Style: Award-winning architectural visualization in the style of V-Ray / Unreal Engine 5 cinematic renders, ultra-realistic materials and lighting, serene luxury resort atmosphere. No text overlays, no watermarks, no distortion.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P (3840×2160 or 2560×1440)
- Frame Rate: 24fps or 30fps
- Audio: Native ambient generation enabled

---

### V02: North Deck — Pool & Café Entrance

**Reference Images:**
1. `docs/image/output/north-deck-render.png` (primary eye-level north view)
2. Detail crop: Close-up of pool water surface with travertine coping and submerged steps (crop from `north-deck-render.png` or extract from `masterplan-approved.png`)

**Reference Audio:** Optional: Water lapping, woven pendant light creaking

**Prompt:**
```text
Generate an 8-second cinematic forward dolly shot starting from the southern edge of the North Deck terrace, moving slowly toward the rectangular turquoise Pool centered beneath the iconic stepped semicircular crown facade. Camera height starts at human eye-level (5.5 feet) and gently rises to 7 feet as it advances, revealing the Pool's travertine stone coping, submerged entry steps along the southern edge, and minimalist Bali teak sun loungers positioned symmetrically on both sides.

Frame the Pool as the central hero element, flanked on the left and right by the open-air Bali Café terraces under dark-timber slatted pergolas with hanging woven rattan pendant lights glowing warmly in 2700K. In the background, the semicircular Art Deco dome rises majestically with clean white plaster, and dense tropical foliage (palms, bird of paradise, frangipani) softens every edge. To the far left, the floor-to-ceiling glass entrance of the Luxury Salon glows softly with warm backlit interior lighting revealing arched brass mirrors and travertine styling stations inside.

Maintain exact photorealistic materials from the reference image: honed travertine flooring, warm teakwood decking on loungers and pergola beams, clear turquoise pool water with subtle surface ripples reflecting surrounding lights and sky, and lush tropical planters.

Lighting: Warm late-afternoon golden-hour sunlight filtering through timber pergola slats, casting crisp striped shadows on the travertine floor. Interior café and salon lighting glows warmly at 2700K, contrasting against the cooling twilight sky transitioning from golden tones to soft blue hour.

Environmental motion: Gentle water ripples on the Pool surface catching light reflections, soft fabric sway on café lounge cushions, palm fronds and tropical foliage moving subtly in evening breeze, woven pendant lights swaying gently. No human figures. Camera motion is slow, smooth, architecturally precise—forward dolly on a cinema-grade stabilizer.

Audio: Native generation of serene ambient soundscape—water lapping gently against travertine pool edges, soft tropical breeze rustling palm leaves, faint woven pendant lights creaking, distant low café conversation murmur. No music.

Style: Photorealistic architectural photography in the style of ArchDaily / Dezeen editorial features, V-Ray rendering quality, natural depth of field, serene luxury resort atmosphere. No text, no watermarks, no distortion, vertical lines perfectly straight.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P (1366×768) for web
- Frame Rate: 24fps
- Audio: Native ambient generation enabled

---

### V03: Bali Café — Left Pergola Wing

**Reference Images:**
1. `docs/image/output/north-deck-render.png` (crop: left café wing with slatted pergola and rattan pendants)
2. Optional: Detail shot of travertine espresso bar counter and rattan-wood seating

**Reference Audio:** Optional: Espresso machine hiss, low conversation murmur

**Prompt:**
```text
Generate an 8-second cinematic lateral slide camera move traveling left-to-right across the open-air Bali Café terrace on the left wing of the North Deck, positioned under the dark-timber slatted pergola with hanging woven rattan pendant lights. Camera starts focused on the leftmost edge of the café seating area and glides smoothly rightward, revealing travertine espresso bar counters, warm minimalist rattan-and-teak wood lounge seating, small round café tables, and the rectangular turquoise Pool visible in the background framed between pergola columns.

Maintain exact photorealistic materials from the reference image: dark charcoal steel pergola beams with warm teak timber slats overhead, honed travertine flooring extending seamlessly from the pool deck, woven rattan pendant lights glowing at 2700K, and lush tropical planters (palms, monstera) integrated into café seating dividers and edges.

The café opens directly toward the Pool and semicircular crown facade in the background, with floor-to-ceiling frameless views and no solid walls—pure indoor-outdoor tropical flow. Warm golden-hour sunlight filters through the slatted timber pergola, casting elegant striped shadows across tables and travertine floor.

Lighting: Late-afternoon golden-hour with natural sunlight streaming through pergola slats. Warm 2700K pendant lights and under-counter LED strips illuminate the espresso bar and seating zones. Soft ambient twilight tones in the background sky transitioning from warm gold to cool blue.

Environmental motion: Woven rattan pendant lights swaying gently in breeze, soft fabric movement on lounge cushions, palm fronds and tropical foliage moving subtly, faint steam rising from espresso bar (optional). No human figures. Camera motion is smooth lateral slide on a cinema-grade gimbal/dolly.

Audio: Native generation of relaxed café ambient soundscape—espresso machine hissing softly, low murmur of distant conversation, gentle clinking of ceramic cups on travertine counters, tropical breeze rustling overhead timber slats and palm leaves. Optional soft instrumental Bali-inspired background music at very low volume (~10% mix).

Style: Photorealistic architectural editorial photography, warm and inviting luxury resort café atmosphere, natural depth of field with foreground tables sharp and pool background softly blurred. Shot in the style of Kinfolk Magazine / Cereal editorial spreads. No text, no watermarks, no distortion.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P
- Frame Rate: 24fps
- Audio: Native ambient generation + optional soft music

---

### V04: Luxury Salon — Glass Pavilion Entrance

**Reference Images:**
1. `docs/image/output/north-deck-render.png` (crop: far-left Luxury Salon glass entrance glowing with warm interior lighting)
2. Optional: Interior detail showing arched brass mirrors and travertine styling stations

**Prompt:**
```text
Generate an 8-second cinematic slow push camera move starting 15 feet in front of the Luxury Salon's floor-to-ceiling frameless glass entrance on the northwest wing of the North Deck, then slowly advancing forward through the open glass doors to reveal the refined boutique salon interior. Camera height remains steady at human eye-level (5.5 feet).

Exterior (first 3 seconds): The glass-and-teak enclosed salon pavilion is tucked into the upper-left corner of the rooftop with a clean flat timber roof deck visible above. Warm architectural skylighting glows softly through translucent roof panels. The frameless glass entrance reflects the surrounding tropical planters (palms, frangipani) and golden-hour twilight sky. Honed travertine flooring extends seamlessly from the outdoor North Deck terrace into the salon entry threshold.

Interior reveal (seconds 4–8): As the camera pushes gently through the glass doors, reveal the serene luxury salon interior: warm backlit arched brass mirrors mounted on textured plaster walls, honed travertine styling station counters with integrated LED strip lighting, sleek matte-black salon chairs, and tropical greenery accents in tall ceramic planters. Soft 2700K cove lighting washes the ceiling, and warm recessed spots highlight each styling station.

Maintain exact photorealistic materials from the reference image: frameless glass walls, warm teakwood framing and door handles, honed travertine flooring, brushed brass mirrors and fixtures, textured warm plaster walls, and lush tropical planters.

Lighting: Warm golden-hour natural light filtering through frameless glass and skylights, blending seamlessly with interior 2700K architectural cove lighting and recessed styling station spotlights. Soft ambient twilight tones outside transitioning to rich warm interior glow.

Environmental motion: Soft fabric sway on salon cape fabrics draped on chairs, faint steam rising from a single warm towel warmer (optional), tropical foliage moving gently in breeze visible through glass walls. No human figures. Camera motion is slow, smooth forward dolly/push on cinema-grade stabilizer.

Audio: Native generation of serene luxury spa-salon ambient soundscape—soft instrumental music (very low volume, Bali-inspired), gentle fabric rustle, faint tropical breeze outside, low hum of salon equipment warming up. No conversation.

Style: High-end architectural interior photography in the style of Architectural Digest / Elle Decor editorial features, warm and inviting luxury boutique atmosphere, natural depth of field with entrance sharp and far interior softly blurred. No text, no watermarks, no distortion.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P
- Frame Rate: 24fps
- Audio: Native ambient + soft music generation

---

### V05: Recovery Suite — East Promenade Boardwalk

**Reference Images:**
1. `docs/image/output/north-deck-render.png` (crop: right Recovery Suite wing with slatted-teak facade opening toward tropical promenade)
2. Optional: Detail of curved eastern balcony with tropical palms and teak boardwalk

**Prompt:**
```text
Generate an 8-second cinematic drifting camera move traveling southward along the lush teak boardwalk of the East Promenade, starting from the northern edge near the Recovery Suite pavilion and gently gliding toward the curved eastern balcony that connects the North and South halves of the rooftop. Camera height remains at human eye-level (5.5 feet) with a subtle gentle pan right to reveal the Recovery Suite's warm timber-slatted facade and the tropical landscaping along the walkway.

The East Promenade is a serene wellness corridor bordered on the left (west) by the tall vertical dark-teak louver screens and lush tropical living walls that cleanly conceal the central mechanical core, and on the right (east) by the curved semicircular projecting balcony overlooking dense green treetops and the urban skyline beyond. The boardwalk itself is warm teakwood decking with integrated low LED bollard lights, flanked by lush tropical planters (palms, monstera, bird of paradise, frangipani) and smooth river-stone landscaping.

The Recovery Suite pavilion on the right features a warm timber-slatted facade (dark teak horizontal slats with gaps for natural ventilation) opening toward the promenade. Soft warm 2700K interior lighting glows through the slats, hinting at the sauna, ice bath, and contrast therapy spaces inside.

Maintain exact photorealistic materials from the reference image: warm teakwood boardwalk decking, dark charcoal steel structural beams, tall vertical dark-teak privacy louvers on the left, lush tropical green living walls, smooth river stones, minimalist glass balustrade along the eastern balcony edge, and dense tropical foliage.

Lighting: Warm golden-hour twilight with natural sunlight filtering through palm fronds and casting dappled shadows on the teak boardwalk. Soft 2700K LED bollard lights illuminate the walkway edges, and warm interior glow from the Recovery Suite filters through timber slats. Cool ambient sky tones in the background transitioning from golden hour to blue hour.

Environmental motion: Palm fronds and tropical foliage swaying gently in evening breeze, soft fabric movement on outdoor lounge cushions on the curved balcony, faint water fountain trickle sound (optional hidden fountain in landscaping). No human figures. Camera motion is smooth drifting dolly with gentle pan, shot on cinema-grade gimbal.

Audio: Native generation of serene tropical wellness ambient soundscape—gentle tropical breeze rustling palm leaves and foliage, distant tropical birdsong, faint water fountain trickle, soft timber slats creaking subtly in wind. No music.

Style: Photorealistic architectural landscape photography in the style of luxury resort editorial features (Aman Resorts / Six Senses), warm and serene tropical wellness atmosphere, natural depth of field with foreground boardwalk sharp and distant skyline softly blurred. No text, no watermarks, no distortion.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P
- Frame Rate: 24fps
- Audio: Native tropical ambient generation

---

### V06: South Fitness — Perimeter Sky Track

**Reference Images:**
1. `docs/image/output/south-fitness-render.png` (primary: track foreground with glass fitness pavilion in midground)
2. Optional: Detail crop of terracotta EPDM track surface with white lane markings and glass perimeter railings

**Prompt:**
```text
Generate an 8-second cinematic track-following lateral dolly shot traveling along the southeast corner of the continuous two-lane Perimeter Sky Running Track, moving left-to-right (west to east) parallel to the track's outer edge. Camera starts positioned 8 feet outside the track lane looking across toward the glass-walled fitness pavilion in the midground, then glides smoothly along the track perimeter revealing the full south rectangular slab layout: the terracotta-red EPDM cushioned running surface with crisp subtle white lane markings, sleek minimalist glass perimeter railings overlooking lush green treetops below, and the striking tropical-modern fitness pavilion nestled inside the track loop.

The fitness pavilion features dark charcoal steel structural beams, overhanging teakwood louvered eaves, and floor-to-ceiling sliding frameless glass walls revealing three distinct interior bays from left to right: the open timber-floored Group Classes studio (left bay), the sunlit Reformer Pilates studio with neat rows of wooden reformer machines (center bay), and the high-end Strength & Conditioning Gym with matte-black power racks, knurled dumbbells, and charcoal rubber flooring glowing with warm recessed linear LED lighting (right bay, prominently visible).

Behind the fitness pavilion in the background, a tall vertical tropical living wall and slatted dark-teak screen neatly conceals the building's central mechanical core. Low warm architectural LED bollard lights line the track's inner edge.

Maintain exact photorealistic materials from the reference image: terracotta-red EPDM cushioned track surface, crisp white painted lane markings, minimalist tempered glass balustrades with slim steel posts, dark charcoal steel beams, warm teakwood louvered canopy, frameless sliding glass walls, matte-black gym equipment, charcoal rubber gym flooring, and lush tropical living walls.

Lighting: Golden-hour sunlight with warm 2700K interior architectural lighting contrasting beautifully against the soft sunset sky transitioning to cool twilight blue. Natural sunlight casts long soft shadows from the fitness pavilion's overhanging eaves across the track surface. Interior gym lighting glows warmly through frameless glass walls.

Environmental motion: Palm fronds and tropical living wall foliage swaying gently in breeze, soft fabric movement on outdoor lounge cushions near track edge (optional), faint reflections of sky and greenery in glass walls. No human figures. Camera motion is smooth lateral dolly on cinema-grade track/gimbal, maintaining consistent framing of the fitness pavilion throughout.

Audio: Native generation of athletic wellness ambient soundscape—gentle breeze sweeping across the cushioned track surface and through gym eaves, distant low equipment clinks from gym interior (very faint), tropical foliage rustling, soft footsteps on EPDM surface (optional single runner passing in distance). No music.

Style: Photorealistic architectural sports facility photography in the style of ArchDaily editorial features and V-Ray rendering quality, shot on a 24mm tilt-shift lens with razor-sharp straight verticals, realistic shadows and reflections in glass. No text, no watermarks, no distortion.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P
- Frame Rate: 24fps
- Audio: Native ambient generation

---

### V07: Gym Interior — Strength & Conditioning Zone

**Reference Images:**
1. `docs/image/output/south-fitness-render.png` (crop: right bay Gym interior with matte-black power racks visible through glass)
2. Optional: Detail shot of power rack cluster with knurled barbells and charcoal rubber flooring

**Prompt:**
```text
Generate an 8-second cinematic slow orbit camera move circling around a central cluster of matte-black power racks inside the high-end Strength & Conditioning Gym (right bay of the south fitness pavilion). Camera starts positioned 12 feet from the power rack cluster at human eye-level (5.5 feet), then slowly orbits 45 degrees clockwise around the equipment zone, revealing the gym's spacious interior: rows of matte-black power racks with knurled Olympic barbells racked, charcoal rubber flooring with subtle texture, fluted warm teakwood accent walls, and warm recessed linear LED lighting strips running along ceiling beams and wall coves.

The gym interior is framed by floor-to-ceiling frameless sliding glass walls on three sides, offering continuous views of the surrounding Perimeter Sky Track, tropical living walls, and lush green treetops beyond. The glass walls reflect soft golden-hour twilight tones from outside. Dark charcoal steel structural beams span the ceiling, supporting the overhanging teakwood louvered canopy visible through translucent skylight panels above.

Maintain exact photorealistic materials from the reference image: matte-black powder-coated steel power racks and equipment frames, knurled chrome Olympic barbells, charcoal rubber flooring with subtle diamond texture, fluted warm teakwood wall panels, frameless tempered glass walls, dark charcoal steel ceiling beams, and warm 2700K recessed linear LED strips.

Lighting: Golden-hour natural light filtering through frameless glass walls and translucent skylight panels above, blending seamlessly with warm 2700K architectural interior lighting—recessed linear LED strips along ceiling beams and wall coves create dramatic warm uplighting and downlighting on equipment and teakwood surfaces. Soft ambient twilight glow outside contrasts with rich warm interior atmosphere.

Environmental motion: Faint reflections of swaying tropical foliage visible in glass walls, soft fabric movement on small gym towels draped on equipment hooks (optional), subtle dust particles floating in warm light beams (optional). No human figures. Camera motion is smooth slow orbit on cinema-grade gimbal, maintaining focus on power rack cluster throughout.

Audio: Native generation of high-end gym ambient soundscape—low controlled breathing (very faint, distant), soft equipment clinks (barbell collars, weight plates settling), gentle air circulation from ceiling fans, faint tropical breeze outside audible through glass. No music.

Style: Photorealistic luxury fitness interior photography in the style of Equinox / Third Space editorial features, dramatic warm architectural lighting, natural depth of field with power racks sharp and far glass walls softly blurred. No text, no watermarks, no distortion, vertical lines perfectly straight.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P
- Frame Rate: 24fps
- Audio: Native ambient generation

---

### V08: Reformer Pilates Studio — Serene Center Bay

**Reference Images:**
1. `docs/image/output/south-fitness-render.png` (crop: center Pilates bay with neat rows of wooden reformer machines visible through glass partitions)
2. Optional: Detail shot of wooden reformer carriage and footbar

**Prompt:**
```text
Generate an 8-second cinematic gentle forward dolly shot traveling down the central aisle of the sunlit Reformer Pilates studio (center bay of the south fitness pavilion), moving between neat rows of bespoke wooden reformer machines positioned symmetrically on both sides. Camera starts at the studio's glass partition entrance looking lengthwise down the aisle, then slowly glides forward at human eye-level (5.5 feet), revealing the studio's serene, light-filled interior.

The Pilates studio features bright natural light flooding through floor-to-ceiling frameless glass walls on the southern edge and translucent skylight panels above, illuminating warm honey-toned wooden reformer machines with black leather headrests and footbars. The floor is warm light-wood timber (maple or birch) with subtle natural grain, bordered by clean white painted walls with minimal brass accent rails for resistance bands and props storage. Soft warm 2700K recessed spotlights provide gentle supplemental lighting.

Glass partitions on the left and right sides separate this tranquil Pilates studio from the adjacent Group Classes studio (left) and Strength Gym (right), maintaining visual connection while acoustically isolating the space. The glass partitions are frameless floor-to-ceiling tempered glass with slim brushed-steel mullions.

Maintain exact photorealistic materials from the reference image: warm honey-toned wooden reformer machines with black leather upholstery, light-wood timber flooring (maple/birch), clean white painted walls, frameless glass partitions with brushed-steel mullions, and soft 2700K recessed ceiling spotlights.

Lighting: Bright golden-hour natural sunlight flooding through southern glass walls and translucent skylights, creating soft diffused even illumination across the studio. Warm 2700K recessed spotlights provide gentle fill lighting. Soft ambient twilight glow visible through glass walls outside.

Environmental motion: Faint reflections of swaying tropical foliage visible through glass walls, soft fabric movement on small towels draped on reformer footbars (optional), subtle dust particles floating in warm natural light beams (optional). No human figures. Camera motion is smooth slow forward dolly down the central aisle on cinema-grade track.

Audio: Native generation of serene Pilates studio ambient soundscape—gentle reformer carriage slides (wooden carriages rolling smoothly on rails, very soft and rhythmic), soft instructor voice giving cues in distance (optional, very low volume), tropical breeze outside audible through glass, faint tropical birdsong. Optional soft instrumental music (spa/wellness style) at very low volume (~10% mix).

Style: Photorealistic luxury wellness interior photography in the style of high-end Pilates studios (Club Pilates / KX Pilates editorial features), bright and airy serene atmosphere, natural depth of field with foreground reformers sharp and far glass walls softly blurred. No text, no watermarks, no distortion.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P
- Frame Rate: 24fps
- Audio: Native ambient + optional soft music generation

---

### V09: Group Classes Studio — Open Timber Floor

**Reference Images:**
1. `docs/image/output/south-fitness-render.png` (crop: left Group Classes bay with open warm timber floor visible through glass)
2. Optional: Detail shot of timber floor grain and minimalist wall-mounted storage

**Prompt:**
```text
Generate an 8-second cinematic slow lateral pan camera move traveling left-to-right across the spacious open timber-floored Group Classes studio (left bay of the south fitness pavilion). Camera starts positioned at the studio's western glass wall looking east across the warm timber floor, then slowly pans right revealing the full interior: an expansive open movement space with warm medium-toned timber flooring (oak or teak), clean white painted walls with minimal wall-mounted equipment storage (resistance bands, yoga blocks, foam rollers on sleek floating shelves), and frameless glass walls on three sides offering continuous views of the surrounding Perimeter Sky Track and tropical landscaping.

The studio is designed for functional movement, mobility training, HIIT classes, and group fitness—no fixed equipment cluttering the floor. Soft warm 2700K recessed ceiling spotlights and linear LED strips provide even, flattering lighting. The glass partition on the right separates this open studio from the adjacent Reformer Pilates studio (center bay), maintaining visual connection.

Maintain exact photorealistic materials from the reference image: warm medium-toned timber flooring (oak/teak with natural grain), clean white painted walls, frameless floor-to-ceiling tempered glass walls, minimal wall-mounted storage with brushed-brass or matte-black hardware, and soft 2700K recessed ceiling lighting.

Lighting: Golden-hour natural light filtering through frameless glass walls, creating warm even illumination across the timber floor. Soft 2700K recessed spotlights and linear LED strips provide gentle supplemental lighting. Soft ambient twilight glow visible outside.

Environmental motion: Faint reflections of swaying tropical foliage visible through glass walls, soft fabric movement on small towels or yoga mats placed on wall-mounted hooks (optional), subtle dust particles floating in warm light beams (optional). No human figures. Camera motion is smooth slow lateral pan on cinema-grade tripod/gimbal.

Audio: Native generation of group fitness studio ambient soundscape—upbeat instrumental fitness music playing softly in background (muted, ~15% volume), soft mat placement sounds (yoga mats being unrolled, very faint), tropical breeze outside audible through glass, faint tropical birdsong. No instructor voice.

Style: Photorealistic luxury fitness interior photography in the style of boutique fitness studios (Barry's Bootcamp / SoulCycle editorial features), warm and inviting open movement space atmosphere, natural depth of field with timber floor sharp and far glass walls softly blurred. No text, no watermarks, no distortion.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P
- Frame Rate: 24fps
- Audio: Native ambient + soft upbeat music generation

---

### V10: Twilight Sanctuary Overview (Hero Closer)

**Reference Images:**
1. `docs/image/output/isometric-approved.png` (primary 3D massing anchor)
2. `docs/image/output/north-deck-render.png` (Pool lit up with underwater lighting for color/material reference)
3. Optional: `docs/image/output/masterplan-approved.png` (overall layout anchor)

**Reference Audio:** Optional: Full ambient mix—water, café chatter, distant music blend

**Prompt:**
```text
Generate an 8-second cinematic high aerial slow spiral descent shot of the entire 20,000 sq. ft. Bali wellness sanctuary at twilight (blue hour transitioning to night), capturing the rooftop in its most atmospheric and inviting state with all interior zones warmly illuminated. Camera starts 70 feet above the rooftop's center looking down at a 60-degree angle, then slowly spirals clockwise while descending to 40 feet, ending with a gentle northeast-facing view that frames both the illuminated North Deck (Pool and Café) and South Fitness Block in one sweeping reveal.

The entire rooftop glows with warm architectural lighting: the rectangular turquoise Pool at the north crown shimmers with underwater LED lighting and surrounding travertine coping illuminated by low landscape lights; the wrap-around Bali Café pergolas glow with warm 2700K woven rattan pendant lights and soft linear LED strips under bar counters; the glass-fronted Luxury Salon radiates warm interior lighting through its frameless walls; the timber-slatted Recovery Suite on the east promenade glows softly through horizontal slats; and the south three-bay glass fitness pavilion (Group Classes, Pilates, Gym) is dramatically backlit with warm 2700K recessed linear lighting, contrasting beautifully against the deep twilight sky.

The continuous terracotta-red Perimeter Running Track wraps around the south fitness block, illuminated by subtle low LED bollard lights. The central screened utility core is cleanly concealed by tall vertical dark-teak louvers and lush tropical living walls that blend seamlessly into the architectural backdrop. Dense tropical foliage (palms, monstera, frangipani) throughout the rooftop sways gently in evening breeze, and the surrounding urban tree canopy frames the building silhouette.

Maintain exact photorealistic materials and lighting from the reference images: warm teakwood decking, honed travertine limestone, dark charcoal steel beams, frameless glass walls, terracotta EPDM track surface, lush tropical planters, and all warm 2700K architectural lighting as described.

Lighting: Twilight blue hour ambient sky tones (deep blue transitioning to soft purple-pink near horizon) contrasting dramatically with warm 2700K interior and landscape lighting throughout the rooftop. Pool underwater lights glow turquoise, café and gym interiors radiate warm golden tones through glass, and low landscape bollard lights illuminate walkways and greenery. Realistic soft shadows and light spill across surfaces.

Environmental motion: Gentle palm fronds and tropical foliage swaying throughout rooftop, water ripples in Pool catching underwater and surrounding lights, soft fabric movement on café lounge cushions and umbrellas, woven rattan pendant lights swaying gently. No human figures. Camera motion is smooth slow spiral descent with clockwise rotation, shot on cinema-grade stabilized drone.

Audio: Native generation of full immersive rooftop evening ambient soundscape—gentle water lapping in Pool, tropical breeze rustling palm leaves and foliage, low distant café conversation murmur and laughter, soft upbeat music playing faintly from Group Classes studio, distant tropical birdsong, faint equipment sounds from gym. Full ambient mix balanced at natural volume levels. No voiceover.

Style: Award-winning cinematic architectural visualization in the style of luxury resort promotional films (Aman Resorts / Six Senses / Four Seasons), ultra-realistic materials and lighting, serene and inviting twilight luxury atmosphere. Shot in 768P resolution with cinematic color grading (rich warm tones, deep blue twilight sky). No text overlays, no watermarks, no distortion.
```

**Output Settings:**
- Duration: 8 seconds
- Resolution: 768P (3840×2160 or 2560×1440) for hero pitch deck closer
- Frame Rate: 24fps or 30fps
- Audio: Native full ambient mix generation

---

## Production Workflow Summary

### Phase 1: Reference Image Preparation (Before Video Generation)
1. ✅ Confirm all approved static renders exist in `docs/image/output/`:
   - `masterplan-approved.png`
   - `isometric-approved.png`
   - `north-deck-render.png`
   - `south-fitness-render.png`
2. Create detail crops for multi-reference prompts (e.g., pool water close-up, gym power rack cluster, café pergola wing) and save as `docs/image/output/details/[zone]-detail-[N].png`

### Phase 2: MiniMax H3 Video Generation
1. Run each prompt sequentially in the order listed above (V01 → V10)
2. For each clip:
   - Upload 2–3 reference images per prompt guidelines
   - Set duration: **8 seconds**
   - Set resolution: **768P** (web clips) or **768P** (hero V01, V10)
   - Enable native audio generation
   - Optionally attach reference audio track (ambient Bali soundscape MP3 if available)
3. Save generated videos as: `docs/image/output/videos/[clip-id]-[zone-name]-8sec.mp4`
   - Example: `V02-north-deck-pool-cafe-8sec.mp4`

### Phase 3: Post-Production & Integration
1. **Color Grade (Optional):** Apply subtle warm color grade preset to unify all clips (DaVinci Resolve / Premiere Pro)
2. **Audio Enhancement (Optional):** Layer high-fidelity ambient audio tracks (licensed Bali tropical soundscapes) if native audio needs reinforcement
3. **Web Optimization:** Export web-ready versions:
   - Format: **H.264 MP4** (maximum browser compatibility)
   - Bitrate: **5-8 Mbps** (768P) / **10-15 Mbps** (768P)
   - Codec: **libx264** (web-safe)
4. **Copy to Website:** Place optimized MP4 files into `website-v2/public/videos/` for scroll-triggered video integration

### Phase 4: Scroll Integration (`website-v2/`)
1. Update `website-v2/src/data/videos.ts` with video inventory metadata
2. Integrate scroll-triggered `<video>` elements in relevant chapter components:
   - V01 (Masterplan) → Chapter 00 (Hero) or Chapter 01 (Masterplan)
   - V02-V05 (North Deck zones) → Chapter 05 (Pool & Café) + Chapter 06 (Salon)
   - V06-V09 (South Fitness zones) → Chapter 02 (Fitness Bays) + Chapter 03 (Track)
   - V10 (Twilight Overview) → Chapter 07 (Investment Case closer)
3. Use `IntersectionObserver` or Framer Motion scroll triggers to autoplay videos when visible in viewport
4. Implement fallback static poster images (the same reference renders used for generation) for browsers with autoplay restrictions

---

## Technical Notes & Optimization Tips

### MiniMax H3 Specific Considerations
- **Spatial Consistency:** Always reference at least 2 approved static renders per prompt to anchor camera angle, materials, and lighting
- **Motion Control:** Use "first frame + last frame" references when you want precise camera start/end positions (MiniMax H3 supports up to 12 footage references)
- **Audio Sync:** Native audio generation works best when prompt explicitly describes sound sources and their spatial relationships (e.g., "water lapping from pool on left, café conversation from right")
- **Resolution Trade-offs:** Generate hero clips (V01, V10) in 768P for pitch deck projection quality; use 768P for all web-embedded clips to optimize page load performance

### Browser Compatibility & Autoplay
- **iOS Safari:** Requires `playsinline muted` attributes on `<video>` for autoplay to work; unmute on user tap
- **Desktop Browsers:** Most modern browsers allow muted autoplay; consider UI toggle for user-initiated audio
- **Fallback Strategy:** Always set `poster` attribute on `<video>` elements pointing to the corresponding static render so users see the approved image immediately while video loads

### File Size Budgets
- **Target per 8-second 768P clip:** 8-12 MB (web-optimized H.264)
- **Target per 8-second 768P clip:** 20-30 MB (pitch deck quality)
- **Total video payload for website:** ~100-150 MB (lazy-load videos below fold, preload only hero V01)

---

## Approval & Iteration Workflow

1. **Generate Draft V01 (Masterplan Aerial) First:** Use as spatial consistency benchmark for all subsequent clips
2. **Review Draft V01 with Stakeholders:** Confirm camera motion speed, lighting balance, and Bali aesthetic match approved static renders
3. **Iterate V01 if Needed:** Adjust prompt (slower camera speed, warmer lighting, more tropical foliage motion) and regenerate
4. **Lock V01 as Spatial Reference:** Use approved V01 as one of the reference videos (MiniMax H3 supports up to 3 reference videos) for V02-V10 to ensure motion language and lighting consistency
5. **Generate Remaining Clips in Batches:**
   - Batch 1: V02-V05 (North Deck zones)
   - Batch 2: V06-V09 (South Fitness zones)
   - Batch 3: V10 (Twilight Overview closer)
6. **Spot-Check Quality:** Review each batch for temporal coherence artifacts (equipment morphing, glass reflection glitches) and regenerate problem clips with adjusted prompts (slower motion, simpler environmental elements)

---

**Ready for MiniMax H3 Generation:** All prompts above are copy-paste ready with structured reference image requirements, camera motion specs, lighting/material anchors, and audio generation guidelines. Generate sequentially, review V01 first, then proceed with remaining clips.
