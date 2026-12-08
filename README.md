# VP Finance Application — AIESEC in Bremen

A standalone application form (a fork of the AIESEC signup form) specifically for the
**Vice President Finance** role in the Bremen local committee.

It is a **3-stage wizard** with a single, consistent step bar at the top:

1. **Die Position** — info about the role + role info booklet link
2. **Deine Bewerbung** — the application form, split into 3 sub-steps
   - 2.1 Personal info
   - 2.2 Language & motivation (+ CV, + external-only questions)
   - 2.3 Consents & submit
3. **Kennenlernen** — book a meeting with the current VP Finance

## UX

- **One consistent layout at every size.** One card per stage; the stage's nav
  buttons (Back left, primary right) always live at the bottom of that same card.
- **Top step bar** (Position / Application / Meeting) is the single navigation
  surface — horizontal on desktop, compact on mobile.
- No floating bottom bar, no separate action cards.

## Files

- `index.html` — markup (3 stages, form sub-steps, journey panel, mobile bar)
- `styles.css` — mobile-first styles + desktop breakpoints
- `script.js` — stage/sub-step state machine, internal/external gating, validation,
  multipart submission, DE/EN translations

## Submission

POSTs **`multipart/form-data`** to:

```
https://automation.roundabout.click/webhook/vpfin-su
```

Payload keys/values **mirror the polar.aiesec.de `/add-su` form** so the existing
n8n automation stays compatible:

| Key | Notes |
|---|---|
| `firstName`, `familyName`, `email` | strings |
| `telephone` | **digits only** (e.g. `+49 176…` → `49176…`) |
| `lc` | always `bremen` |
| `applicationType` | `internal` \| `external` |
| `german`, `english` | `a2`…`c2`, `native` |
| `weeklyHours` | `1-4` \| `5-8` \| `9-12` \| `12+` |
| `motivation_text` | free text |
| `occupation`, `mktChannel` | polar slugs (external only) |
| `motivation` | boolean array `[exp, network, social]` (external only) |
| `ageBetween1830` | boolean (external only) |
| `semesterAbroadPlans` | `yes` \| `no` \| `not_sure` (external only) |
| `dataSecurity`, `contactAllowed` | booleans |
| `utmSource`…`utmContent`, `landingUrl`, `referrerUrl`, `language` | attribution |
| `turnstileToken` | placeholder (Turnstile TBD) |

The `data` part holds the full payload as a JSON string; scalar fields are also sent
as individual parts for easy access in n8n, and the CV travels as the binary `cv` part.

### CV upload (n8n)

Set the n8n **Webhook node** to accept **Binary Data**, then read `$binary.cv`. The form
whitelists `.pdf/.doc/.docx` and caps size at 5 MB client-side.

## Internal vs external applicants

The first question gates the form. **Internal** members skip the external-only questions
(`occupation`, `mktChannel`, `motivation`, `ageBetween1830`, `semesterAbroadPlans`),
which are hidden and excluded from the payload.

## Notes

- Live calendar link: `https://calendar.app.google/rsvxaEK8ST9Rg9aK8`
- Role info booklet: `https://docs.google.com/presentation/d/10Io4EKt4UG31T6i67mImttmZL6-ob8F_15LM02bERU0/edit`
- Instagram: `https://instagram.com/lc.bremen` (shown in the Stage 3 contact line)
- Turnstile anti-bot is **not** wired yet (placeholder `TURNSTILE_TOKEN`).
- German levels start at **A2** (role requires bilingual DE + EN).
