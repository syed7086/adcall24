# Adcall24 Content Editing Guide (`dev` branch)

All newly added placeholder sections on the `dev` branch are marked with both:
- HTML comments: `<!-- EDIT: ... -->`
- Visible bracketed markers: `[ ... ]`

Search for `EDIT:` or `[` in your editor to jump directly to every slot before publishing.

## Editable Sections by Page

### `index.html` (Home)
| Section | What to edit |
| --- | --- |
| Performance Snapshot | 4 KPI numbers & labels (`[XX+]`, `[X.Xx]`, `[$XXM+]`, `[XX%]`) |
| `05 — Process` | 4-step workflow intro, titles, and short descriptions |
| `06 — Case Studies` | 3 client result cards (platform/category tag, brand, summary, metric) |
| `07 — Testimonials` | 2 seller quote cards (quote text, name, role & brand) |
| `08 — FAQ` | 5 `<details>` accordion questions & answers |
| Footer (`Connect`) | Replace `[LinkedIn]` and `[Instagram / X]` URLs and optional tagline |

### `services.html` (Services)
| Section | What to edit |
| --- | --- |
| `06 — Plans` | 3 pricing tiers (`Starter`, `Growth`, `Enterprise`), prices (`[$X,XXX]`), descriptions, and checklists |
| `07 — Cadence` | 4 deliverable summary cells (weekly optimizations, calls, dashboard, support) |
| `08 — FAQ` | 3 service-specific Q&A items |
| Footer (`Connect`) | Replace `[LinkedIn]` and `[Instagram / X]` URLs |

### `who_we_are.html` (Who We Are)
| Section | What to edit |
| --- | --- |
| `03 — Platforms & Tools` | Add/replace `[Add Tool / Partner]` pills |
| `05 — Leadership` | 3 team cards (`[Founder Name]`, roles, bios). To add a real headshot, drop the photo in `assets/images/` and replace the initials inside `.team-avatar` with `<img src="assets/images/your-photo.jpg" alt="Name">`. |
| `06 — Journey` | 3 vertical timeline milestones (`[Year]`, title, summary) |
| Footer (`Connect`) | Replace `[LinkedIn]` and `[Instagram / X]` URLs |

### `contact_us.html` (Contact Us)
| Section | What to edit |
| --- | --- |
| Direct Details | Business hours, response time, and location rows |
| Social Links | Replace `#` URLs and labels for LinkedIn, X / Twitter, Instagram, WhatsApp |
| Next Steps | 3 post-inquiry step cards |
| Footer (`Connect`) | Replace `[LinkedIn]` and `[Instagram / X]` URLs |

## Quick Theme Customization (`css/styles.css`)

Edit the CSS variables inside `:root` at the top of `css/styles.css`:
- `--color-accent`: Main button/link brand color (currently `#00317f`)
- `--color-bg` / `--color-bg-alt`: Page canvas colors (`#ffffff` / `#f9fafb`)
- `--color-border`: Hairline divider color (`#e5e7eb`)
- `--font-display` / `--font-body`: Headings and body font families

## Git Branch Reminder

- `main` holds the original verbatim revamp (`4f5924c`).
- `dev` holds this minimalist redesign with editable sections.
- Once you replace the `[ ... ]` placeholders and approve the look, merge `dev` into `main` when ready to publish.
