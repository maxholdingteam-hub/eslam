# Max Motors / Max Design — content playbook

Marketing content for **Max Motors** (Saudi car dealer) and its sister brand **Max Design** (interior and architectural design and build). The user writes in Arabic; reply in Egyptian Arabic. Captions and voiceovers are in Saudi dialect.

## Standing rules (from the client)
- **Credits: never spend Higgsfield credits (images, video, voice, music) without the client's explicit approval first.** State the plan and estimated cost, then wait for a yes.
- Keep the look realistic.
- **Max Motors end card:** logo and the unified number **920018915** only, nothing else.
- **Max Design number:** **0579277975**.
- **Campaign messaging:** "كاش أو تمويل" only. No prices and no offers.
- **Don't repeat:** use a new style, assets and music in every video.
- **Captions:** always deliver a caption with every video, and a cover when asked.
- **Presenter:** use Abu Turki (Max Motors' presenter) instead of AI people. **Update: never say or write his name** (not in voiceover, on-screen text, tags or captions); keep using his photos as usual. His reference photo is `production/tools/abu_turki_ref.png`; new expressions are made with Higgsfield edits. He has to approve the edited expressions.
- **Covers (brand identity, matches maxmotors.sa):** photographic studio covers made in `production/covers/photo/`: gpt_image (2 credits each, with approval) recomposes the listing photo / presenter photo into a 9:16 shot of the site template (black studio, glowing copper wireframe M, orange horizon, glossy reflection); overlay uses the site's identity: Cairo font, gold #C9A227 only, gold pill badge (نختصرها لك/إعلان/تحدي/ترند), white title with one gold word, logo; key content in the middle 3:4. Finished covers in `MaxMotors_Covers/` (older versions in `v2_composite/`, `v1_video_frames/`). Presenter covers need his approval.
- **Covers with the presenter: never put text over his face.** Keep the logo small above his head and the badge/title/bar in the lower part over a dark gradient (see `production/motion/glass_presenter/cover/`).
- **Posters (feed 1080×1350):** `MaxMotors_Posters/`; sources in `production/posters/<set>/` (HTML per poster, rendered with `rec.js ... 0` then cropped to 1350). Set 1: next car (KAFD), family (villa), brands lineup, cash/finance typographic, companies fleet, first car (minimal). Clean car cut-outs without the white border come from `carcut.py` with the border line disabled.
- **Post identity (Instagram, approved):** (cover template fixes: title lines use `display:table` so the fit-to-width loop measures text width; the gold line has bottom padding so descender dots (ي) aren't clipped by background-clip:text, badge at top 955px; template in `production/motion/series_ev_or_gas/cover/cover.html`) gold metallic logo on top (M + MAX MOTORS), white headline line + metallic-gold line, gold hexagon button «كاش أو تمويل», car in a golden-hour cinematic scene in the lower half, black bottom bar with 920018915 (white) and maxmotors.sa (gold); Cairo font. Set 2 (8 posters + 4 sales reels) in `MaxMotors_Posters/Set2_KashOrTamweel/` and `MaxMotors_Reels/Sales_Set1/`; sources/templates in `production/posters/set2_kash_or_tamweel/` (gpt_image 3:4/9:16 ≈2 credits each, Kling 3.0 Turbo 1080p 10 credits, music ≈3).
- **App (PWA):** `app/` — catalog of all site listings (no prices), car page, «اطلبها: كاش أو تمويل» lead form, companies form, favorites, contact. Data rebuilt with `python3 app/tools/build_data.py`; settings (WhatsApp, lead endpoint, branches) in `app/config.js`. See `app/README.md`.
- **Site listings:** skip any car with no interior photo. When the source is a competitor such as Emad Al-Din, use their photos as a design reference only: generate new images in our template and never take their logos, plates or watermarks.

## Voiceover (important)
- **Approved voice: the presenter's own cloned voice, with his consent.** It is a Higgsfield custom voice ("Max Motors Presenter (Saudi)", `voice_type element`, `voice_id fe647dd5-fc13-478b-bd36-524972f8c876`), cloned from his real Saudi voice in the Kashta reel (`production/tools/presenter_voice_ref.mp3`).
  - **Engine:** `text2speech_v2 --variant elevenlabs --voice_id <id> --voice_type element --prompt "<text>"`. This gives the best dialect.
  - **Engines not to use:** Seed Audio is weak in Arabic, and MiniMax drops words.
  - **Rejected generic voices:** Marcus, Omar and MiniMax mispronounced Saudi dialect. Don't use them.
- **Writing the script:**
  - Short lines.
  - Avoid foreign loanwords (البودي, تشيّك…), and avoid «تدوّر», which comes out as «تتدوّر».
  - Avoid ق where you can.
  - Write «البَرّ» with diacritics; plain «البر» is mispronounced. Write «تَبِي» with diacritics too (plain «تبي» often comes out as «تبقى»).
- **Every line:**
  - Generate 2 takes per line, as separate clips.
  - Check them with whisper medium and pick the cleanest.
- **Before publishing:** the client should listen to the result.
- **Current client preference (latest):** the voice from the 16–17 Nov videos, Marcus (ElevenLabs v4, `6f98d3dd-324f-4845-8c28-c1d1647a06cd`), with every word checked. Splice in any phrase that comes out wrong. The client disliked the cloned voice and the presenter's real desk photo, so use his halftone paper cut-outs only (the 16–17 Nov explainer style). Videos without voiceover are still allowed. Give each line 1.5–2.5 s of reading time and put a SFX under every scene change.

## Team (AI agents in `.claude/agents/`)
For any large request, start with `head-of-marketing`: it plans, delegates and gives final approval with the checklist.

| Agent | Role |
| --- | --- |
| `head-of-marketing` | The head: plans, delegates, reviews against the rules |
| `content-strategist` | Ideas, hooks, trends, weekly publishing calendar |
| `copywriter` | Saudi-dialect on-screen text, scripts, captions |
| `voice-producer` | Voiceover in the approved voice, pronunciation checks |
| `motion-editor` | Builds and renders the video, mixes the audio |
| `designer` | Covers, posters, cut-out assets, presenter expressions |
| `listings-specialist` | Site listing photo packs |
| `media-buyer` | Paid campaign planning (does not spend without approval) |
| `ads-manager` | Campaign tracking and weekly reports |
| `data-analyst` | Account performance analysis and market research |

## Tools (`production/tools/`)
| File | What it does |
| --- | --- |
| `gen.sh NAME ASPECT PROMPTFILE REFS...` | Generates an image with gpt_image_2_6 (Higgsfield CLI) |
| `key.py` | Removes a green #00FF00 background |
| `cut.py` | Cuts out the presenter (rembg birefnet-portrait) with a halftone look and a white border |
| `rec.js page.html out.mp4 secs fps [times]` | Records an HTML page that exposes `window.render(t)` into a video, or into frames for review |
| `shot2.js` | HTML → transparent PNG |
| `mix.py` | Mixes voiceover, music and SFX with loudnorm -14 |
| `poll.sh` | Waits for Higgsfield jobs to finish |
| `sp.py` | Splices a voiceover phrase |
| `carcut.py SRC NAME CROP [color]` | Cuts a car out of a site-listing image (removes the template's gold M logo), halftone by default or `color` |
| `sfx/`, `music/` | Sound library. All the older tracks have been used; generate new music with `elevenlabs_music_v2_5` (Higgsfield, `--force_instrumental true`) |

- **Higgsfield CLI** is sometimes slow. Submit with `--json` without `--wait`, then use `poll.sh`.

## Project files
- Every video lives in `production/motion/<name>/` (`ad.html`, `cover.html`, `as/`, `voiceover.mp3`).
- **The explainer series (paper cut-outs).** It used to be called «أبو تركي يختصرها»; new episodes use the tag «نختصرها لك» without his name:
  - Ep. 1, 3 questions: `explainer_3questions`
  - Ep. 2, cash or finance: `explainer_cash_or_finance`
  - Ep. 3, 5 checks before you drive off: `abuturki_ep3_5checks`
  - Ep. 4, first week (part 2): `abuturki_ep4_firstweek`
  - Special (promo), why Max Motors: `abuturki_special_whymaxmotors`
  - Special (promo), guess the car from its silhouette: `abuturki_special_guessthecar`
  - Challenge: 6-second quiz (5 zoomed details, countdown, score): `abuturki_quiz_6seconds`
  - Ep. «سيدان ولا جيب؟» (city/fuel → sedan, family/desert → SUV, try both; new halftone assets + 2 new presenter expressions, Marcus vb take): `series_sedan_or_suv`
  - Ep. «كهربائية ولا بنزين؟» (city + home charging → electric BYD Seal, travel/desert → petrol Patrol; new cut-outs + 2 new presenter expressions; VO spliced from two Marcus takes; cover = post identity on a golden photo of both cars): `series_ev_or_gas`
  - Ep. «فل كامل ولا ستاندر؟» (basics + saving → Camry standard; panorama/leather/sensors → H9 full; "ستاندر" spelled the Saudi way; Marcus take va checked in English; identity cover): `series_full_or_standard`
  - Ep. «كامري ولا أزيرا؟» (comparison: Camry 4-cyl 2.5L economy/daily vs Azera V6 3.5L luxury/quiet/highway power; both 8-speed auto, 5 seats; no hp numbers; Marcus take va; new cut-outs + 2 new presenter expressions t_versus/t_cross2; identity cover on Riyadh boulevard photo; **got good reach — model-vs-model comparisons work, make more**): `series_camry_or_azera`
  - Ep. «باترول ولا لاندكروزر؟» (both 3.5L twin-turbo V6 + 4×4; Patrol 2026 = new design, wide screens, luxury; LC = durability, desert, lasts years; ending «وعندنا اللي يناسبك» since LC isn't in our listings; VO = va hook + vb rest, with the two «البر» lines regenerated as «البَرّ» (diacritics fix the pronunciation); new cut-outs + presenter expressions t_think/t_point; identity cover on dunes): `series_patrol_or_landcruiser`
  - Ep. «باترول ولا سيكويا؟» (both in our listings → «وعندنا الاثنين»; both 7 seats + 4×4; Patrol = 6-cyl turbo, 9-speed, new design, presence; Sequoia = hybrid petrol+electric, 10-speed, saves fuel; COLOR car cut-outs from listings (carcut color) for variety; Marcus take va; presenter expressions t_scale/t_thumbs; identity cover on Tuwaiq road): `series_patrol_or_sequoia`
  - Ep. «ألتيما ولا كامري؟» (both in listings; both 4-cyl 2.5L, 5 seats; Altima = smooth economical CVT («جير ناعم وموفّر»), big screen, sporty design; Camry = 8-speed, stable on the road, well-known name; color cut-outs via carcut with the gold-M box disabled (the box cut into car roofs); Marcus take vb; expressions t_count/t_wink; cover on Jeddah corniche): `series_altima_or_camry`
  - Ep. «توسان ولا سبورتاج؟» (Sportage in listings, Tucson NOT → ending «وعندنا اللي يناسبك»; shared: same family, 5 seats, wide curved screen; Tucson = sharp lines, hidden lights in the grille, calm luxury; Sportage = boomerang lights, rotary gear, panoramic roof; Tucson cut-out generated in color on green; Sportage via carcut color WITH the gold-M box (without it the M remnant stays on the hood) — check each car; VO = va hook + vb, verdict regenerated as «تَبِي» via the Higgsfield MCP generate_audio (model elevenlabs_v4 with a `dialogue` list) when the CLI create hung; build.py + times.json rebuild the page): `series_tucson_or_sportage`
  - Ep. «رينجر ولا هايلكس؟» (Ranger in listings, Hilux NOT → «وعندنا اللي يناسبك»; shared: double cab, 4×4, work + «البَرّ»; Ranger = turbo engine, big vertical screen, distinctive lights; Hilux = known durability, simple and practical, lasts years; Ranger via carcut color with the gold-M box (clean), Hilux generated in color on green; VO + music via the Higgsfield MCP (CLI create hangs), «تَبِي» written with diacritics came out right in take vb, hook from va (clear «ولا»); expressions t_flex/t_salute; cover in AlUla rocks): `series_ranger_or_hilux`
  - Ep. «هافال ولا مونجارو؟» (both in listings → «وعندنا الاثنين»; shared: 5 seats, wide screens, panoramic roof; Haval H6 = two versions (HEV hybrid saves fuel + GT sporty turbo, both cut-outs shown); Monjaro = turbo, 4×4, diamond-stitched leather; all three cars via carcut color with the gold-M box (clean); VO + music via the Higgsfield MCP, Marcus take vb (clear «ولا»; whisper hears «تَبِي» as «تبت» but English reads «if you want»); expressions t_peek/t_clap; cover at Diriyah mud walls): `series_haval_or_monjaro`
  - Ep. «ديفندر ولا برونكو؟» (both in listings → «وعندنا الاثنين»; shared: 4×4, made for «البَرّ» and trips; Defender = luxury cabin, air suspension, two versions short 90 / long 110 (both cut-outs shown); Bronco = removable roof and doors, classic-modern design; ORANGE Defender needs carcut WITHOUT the gold-M box (the box eats orange paint), white D90 and grey Bronco fine with it; Marcus take vb («سقف» clean); expressions t_binoc/t_wave; cover at the Edge of the World cliffs): `series_defender_or_bronco`
- **Promo, 4 steps on a board-game road map (no name):** `promo_4steps_roadmap`
- **Promo, chalkboard menu «وش تطلب اليوم؟» (color car cut-outs, own music):** `promo_menu`
- **Promo, chat with voice notes in the presenter's cloned voice:** `promo_chat_voicenotes`
- **Promo «نداء أخير», airport split-flap board (made by the agent team):** `promo_lastcall`
- **Promo «صح ولا غلط؟», 4 myths with stamps, in the series' paper cut-out style (Marcus voice):** `promo_trueorfalse`
- **Promo «قطاع الشركات», company fleets: cars for management, sites and staff buses, cash or corporate finance (paper cut-outs, Marcus voice):** `promo_companies`
- **Promo «وجهتك: سيارتك الجديدة», realistic in-car navigation screen with turn banners and cards (Marcus voice as the nav voice; not paper cut-outs):** `promo_navigation`
- **Promo «نتيجة البحث», light search-engine UI: typed questions, suggestions, first result Max Motors (Marcus voice):** `promo_search`
- **Reel «كم واحد يصيدها؟», real Riyadh KAFD photo + car sticker, 920018915 hidden on a building, zoom reveal (no voice; from a TikTok trend):** `promo_hiddennumber`
- **Reel «مهمة جديدة», open-world game loading-screen style (GTA 6 trend, original art, no game logos), objectives checklist:** `promo_mission_gta`
- **Reel cards trend: presenter (Higgsfield, from his ref photo; Kling 3.0 Turbo clips) swipes our كاش/تمويل cards, car appears. Needs his approval before publishing. Printable cards + shoot plan for a real version in `production/shoots/trend_cards/`:** `trend_cards_reveal`
- **Reel «كم واحد يصيدها؟» pause challenge: car sweeps fast through a fixed white outline every 0.8 s, exactly one fitting frame per pass (the real format of the TikTok trend):** `reel_catchthecar`
- **Promo «وين ما كان مشوارك» — cinematic live-action look: 5 Seedance 2.5 1080p clips (80 credits each) from gpt_image stills built on listing photos (H9 highway dawn, Camry KAFD rain night, Jetour dune, Staria villa door opening, H9 showroom); Marcus VO lines placed per scene:** `promo_cinematic_journey`
- **Promo «كل واحد وذوقه» — cinematic, 4 Seedance clips (Rolls Ghost palace = الفخامة, Defender Tuwaiq = المغامرة, Ferrari Al Hada = السرعة, Sierra date farm = للشغل), big gold category words, 2×2 grid finale; Marcus VO take va:** `promo_cinematic_taste`
- **Reel «اختار سيارتك بلمسة» — real presenter footage (3 clips from Drive, silences cut), intro = logo + 3 cards popping from his hand (mediapipe hand_landmarker); then ONE fixed big futuristic HUD screen (dark glass, glowing gold corner brackets, grid + scanlines, MAX MOTORS // header with LIVE, rotating ring, hologram boot-up, car in target brackets with typed data rows) (left, below face level) whose content slides in the same direction as his finger (enter from left, exit right) on each word (جيب/سيدان/بيكاب/كله متوفر/app/site/920018915); no tether line; the screen disappears when he starts the offer part. Rendered in HTML over frames. Script/test in `MaxMotors_Reels/GlassUI_Presenter/`:** `glass_presenter`
- **Presenter shoot 2 (3 new clips, silences cut) — two versions in `MaxMotors_Reels/GlassUI_Presenter/Shoot2/`: (a) «Giant screen»: at «تبي جيب» a scan line wipes the room dark and a giant HUD wall screen appears behind him (person cut out per frame with rembg u2net_human_seg), cars switch with names at the top; (b) «Ring»: 4 option cards in the intro, then a 6-screen hologram ring orbits his waist (back half behind him, front half in front), ring v2 floats ABOVE his raised fingertip (fingertip found as the highest arm point beside his head in the person mask), follows his hand and turns with his finger; the named car lands in front above the finger; name shown at the bottom. (c) «Glass, more screens» — APPROVED by the client (cover + caption in Shoot2/): clear tinted Vision-Pro-style glass, 6 intro screens, 10-screen ring above the finger + outer ring of glass tags (كاش/تمويل/متوفر…), app/site/number as three glass screens that stay together. Ring anchor uses zero-lag smoothing (median + centred moving average, 60% of hand motion) so it does not shake or lag. Sources in `glass_presenter_shoot2/`:** `glass_presenter_shoot2`
- **Max Design «قبل / بعد»: 3 realistic spaces (facade, majlis, kitchen) raw → finished with a slider wipe (no voice):** `maxdesign_before_after`
- **Max Design «من المخطّط للحقيقة»: blueprint plan draws itself, crossfades into a matching 3D cutaway, dives into the real majlis (no voice):** `maxdesign_plan_to_reality`
- **Max Design posters set 1 (1080×1350, `MaxDesign/Posters_Set1/` + Captions.txt; sources `production/posters/maxdesign_set1/`):** gpt_image 3:4 photos (majlis, kitchen, bedroom, Najdi facade, garden, designer desk) + HTML overlay: MD gold logo top, gold pill tag, white title + gold-gradient word, black bar «تصميم · تنفيذ · تشطيب» + 0579277975; Cairo font.
- **Max Design «نفس المجلس… وش تختار؟» (no voice): one majlis in 4 styles (Najdi first, the other 3 generated with it as reference so the room stays identical), gold-edge wipes, numbered badges, 2×2 grid «اكتب رقمك بالتعليقات», own music:** `maxdesign_choose_style`
- **Max Design «جولة في بيت من تصميمنا» (no voice): 4 consistent Najdi-modern stills (door → majlis/kitchen/bedroom made with the door as reference) animated with Kling 3.0 Turbo 1080p (10 credits each), room labels 01–04, gold light-leak transitions, end card logo + 0579277975:** `maxdesign_home_tour`
- **Max Design «من العظم للتسليم» (no voice): one majlis in 4 build stages (concrete shell → plaster/gypsum → floors + lighting → finished), stages 2–4 generated with the shell photo as reference so the room stays identical; Kling clips on stages 1/3/4, bottom-up gold-line wipes, stage labels 01–04 with a progress bar:** `maxdesign_build_stages`
- **Max Design «نفس البيت… بس بالليل» (no voice): facade, majlis, garden in day then night (night made with the day photo as reference), gold slider line with a bulb knob wipes day → night; the garden night continues as a Kling clip:** `maxdesign_day_night`
- **Max Design carousel «5 أخطاء تخرّب ديكور بيتك» (7 slides 1080×1350, `MaxDesign/Carousel_5Mistakes/` + Caption.txt; sources `production/posters/maxdesign_carousel_5mistakes/`):** gpt_image split-screen wrong/right photos of the same room, ✕ غلط / ✓ صح tags, tip under each, CTA slide.
- **Finished videos:** `MaxMotors_Ads/`, `MaxMotors_Reels/`, `MaxDesign/`.
- **Site listings:** `MaxMotors_Site_Listings/<Brand>/<Model>` (full quality), a `_مضغوط` folder (compressed) and a zip, plus `بيانات_السيارة.txt`.
