# MPG Offshore · V05 · Creative reset

Status: styleframes for approval. Local preview route `/creative-v05` (port 3140). The published home (`/`) and `/products` are unchanged. Checkpoint of the previous version: Git tag `v04`.

## 1. Territory

**Precision without compromise.** It is used as the internal creative territory and as the title of the review cover. It is not used as the hero headline.

Hero headline, recommended: **Engineered to perform.** Supporting line: **Integrated solutions for critical operations.**

Why this headline:

- It speaks about the result the client buys (equipment that performs), not about the company.
- It is verifiable in tone and avoids the overpromise of "without limits", which reads as generic and can sound unserious to a buyer of maintenance services.
- "Engineering without limits" stays available as alternative B in the preview (`?headline=b`) for comparison.

## 2. Visual system

| Role | Colour | Share | Use |
|---|---|---|---|
| Dominant surface | Warm white `#F7F7F5` | ≈ 60% | Hero, joint venture, catalogue |
| Secondary surface | Titanium `#D8DCE0` (tint `#E9ECEE`) | ≈ 22% | Service stage, hairlines, operators (+ =) |
| Type and result panels | Graphite `#101820` | ≈ 14% | Text, the "MPG Offshore" result panel |
| Action and signal | Cobalt `#123DA0` | ≈ 4% | CTAs, active tab, capability markers, slewing ring of the 3D object |

Rules:

- Cobalt never fills a large block, with one exception: the closing CTA band.
- Photos are slightly desaturated (`saturate 0.8`). They are never tinted blue.
- No glow, no neon, no decorative gradients. The only gradients allowed are functional: a legibility gradient under captions on photos, and the contact shadow under objects.

Type:

- **Host Grotesk** (SIL OFL) for everything: display at weight 500 with −4.5 to −5% tracking, body text at weight 400.
- **Geist Mono** only for rare metadata, such as a provider label or a note on a conceptual model.
- Sentence case throughout. No condensed type and no decorative numbering.

Composition:

- 12-column grid, 56 px margins at 1920.
- Asymmetry: text in the lower left, object in the right two thirds.
- Each chapter has its own composition:
  - Hero: object on a clean surface.
  - Services: tabs and a large stage.
  - Joint venture: an equation, two photos plus a graphite panel.

## 3. Styleframes

1. **Hero.** A ducted azimuth thruster modelled in three.js:
   - Satin paint, nickel-aluminium bronze propeller, cobalt slewing ring.
   - Studio lighting and a contact shadow.
   - Motion: a slow azimuth sweep, the propeller turning, light cursor parallax, and an exploded view on scroll (propeller and nozzle move out along the axis).
   - Static frame under reduced motion.
   - Labelled "conceptual model": it does not represent a specific product.
2. **Integrated services.**
   - Six tabs (arrow keys work), one large stage.
   - Two visual modes, each service keeping its own surface tone:
     - Isolated object, for engines and turbochargers, using official manufacturer images.
     - Context photography, for propulsion, automation, logistics and management.
   - Each service shows its title, an objective description and three capabilities.
   - A side drawer holds the full technical scope (closes with ESC) and the "Request this service" CTA, which leads to the existing RFQ flow.
3. **Joint venture & credibility.**
   - The equation: GAVEA GROUP (operational infrastructure) + Marine Power Services (technical expertise) = MPG Offshore, in a graphite panel listing the five stages of the operation.
   - Below it: 15+ years of MPS with the 2010–2019 timeline.
   - Logos are separated into "Clients" and "Equipment we work on". Manufacturers are not presented as clients or partners.

## 4. Critical review

| Question | Answer |
|---|---|
| Does it have its own personality? | Yes in the hero and the services stage. The joint venture section still depends on the photos, which are generated. |
| Does it work without animation? | Yes. Every frame was checked as a static image. |
| Do the assets look real and sophisticated? | Partly. The 3D object and the official cutouts do. The generated scenes (people, port) still look AI-made. This is the main gap. |
| Does the typography have hierarchy? | Yes: display, section, text and metadata are distinct, even in thumbnails. |
| Is the message commercial and clear? | Yes: who we are (JV), what we do (6 areas), how to ask (CTA in each service). |
| Is it at EVORK / DAYOFF level? | The system and the hero are. It will only reach that level overall once real photography replaces the generated scenes. |
| Does it look like a template? | It no longer looks like a dashboard: no cards, no glow, no decorative numbers. The JV equation is the most "designed" piece. |

## 5. What is still pending before applying it to the home

- Approve the direction, the headline, the font (Host Grotesk) and the hero thruster.
- Produce the assets listed in `V05_ASSET_PLAN.md`.
- Chapters 04 (Proven experience) and 05 (Portfolio & contact) still need to be designed in the new system. The closing band in the preview only signals them.
- `/products`: adjust tokens (type and colour) only after approval, with no structural change.

## 6. Applied to the home (approved on 10/12/2026)

- `/` now runs the V05 in five chapters:
  1. Hero with the 3D thruster.
  2. Joint venture as an equation.
  3. Services in tabs with a stage.
  4. Proven experience: 15+ years with the timeline, selected operations, clients, and equipment manufacturers, each kept separate.
  5. Product portfolio with real photos, a cobalt contact band, and a graphite footer.
- The request form no longer lives on the page. It opens in a side panel from any "Request a solution" or "Request this service" button, with the service already filled in when there is one. It closes with ESC.
- The panel runs the existing RFQ demo, which sends nothing.
- EN/PT switch in the hero header and in the footer.
- The V04 home is kept at `/v04` for comparison.
- `/products` keeps its structure. Only the tokens and the footer changed: Host Grotesk, cobalt, labels without capitals.
- The `/creative-v05` board stays as an internal reference.
