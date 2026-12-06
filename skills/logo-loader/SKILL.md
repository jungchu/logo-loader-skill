---
name: logo-loader
description: Turn a logo or any image into a full-screen page loading screen (preloader) with pure CSS animation that plays once per browser session. Nine effects (pulse, ring, flip, bounce, shine, fill, draw, pop, dots); aspect ratio, background color and duration are configurable. Use when someone wants a loading screen, preloader or splash animation from a logo or image.
license: MIT
metadata:
  author: Jung Chu
  version: "1.0.0"
---

# logo-loader

Turns the user's logo, or any image, into a full-screen page loading screen. Pure CSS animation plus two small vanilla JavaScript snippets. No libraries or frameworks; works on any web page.

Always communicate with the user in the user's language. The code and its comments stay as they are in the templates.

## How it works

1. An inline script in `<head>` checks sessionStorage. If the loader has already played in this tab, it adds `ll-skip` to `<html>`, and CSS hides the loader before it is ever painted, so there is no flash.
2. The loader markup sits at the very start of `<body>`, so on a first visit the logo animation is the first thing on screen.
3. A script before `</body>` waits for the page's `load` event (showing the loader for at least `minShow`, at most `maxWait`), fades the loader out, then removes it.
4. Safety nets: with JavaScript disabled, `<noscript>` keeps the loader from showing. If the JavaScript fails, CSS hides the loader after 10 seconds. With "reduce motion" enabled, only the static image is shown.

"Once per session" uses sessionStorage: navigating or reloading within the same tab does not replay it; opening a new tab or reopening the browser plays it once more. This is expected behavior.

## Files

| File | Purpose |
|---|---|
| `templates/loader.css` | All styles and the nine effects |
| `templates/loader-head.html` | The `<head>` part: preload, styles, noscript, settings and the session check |
| `templates/loader.html` | Loader markup, placed at the start of `<body>` |
| `templates/loader.js` | Placed before `</body>`; fades out and removes the loader |
| `checklist.md` | Fixed acceptance checklist; always run it before delivering |
| `examples/demo.html` | Demo page that switches between the nine effects (for previewing, not a deliverable) |

## The nine effects

| class | Name | Default duration | Suitable images | Notes |
|---|---|---|---|---|
| `pulse` | Pulse | 1.6s | Any | Calmest; default when no effect is chosen |
| `ring` | Ring | 1s | Any; best near-square | Image stays still, a ring spins around it |
| `flip` | 3D flip | 2s | Any | |
| `bounce` | Bounce | 1.2s | Any | Playful |
| `shine` | Shine | 2s | Best with transparent PNG/SVG | The light band is clipped to the image shape with a CSS mask; the image must be same-origin or CORS-enabled |
| `fill` | Fill up | 2.2s | Any | A faded grey copy underneath, the color image revealed bottom-up on top; completes the fill before fading out |
| `draw` | Line draw | 2.6s | **Inline SVG only** | Not possible with PNG/JPG; see below |
| `pop` | Pop in | 0.7s entrance + 2s loop | Any | Pops in, then breathes gently |
| `dots` | Image + dots | 1.2s | Any | The safest combination |

## Steps

### 1. Get the image and determine its format

- Get the image the user uploaded, or its URL.
- Determine the format: raster (PNG/JPG/WebP) or SVG.
- If the image dimensions can be read, derive the aspect ratio as width/height, e.g. 1134×280 → `1134/280`. Otherwise ask the user.

### 2. Ask only what is still unanswered

Do not ask about anything the user has already specified. Ask the rest in one go:

1. **Effect:** list the nine effects (class + name + one-line description) for the user to choose from.
2. **Aspect ratio:** if read from the image, ask the user to confirm; otherwise ask for it.
3. **Background color:** default `#ffffff`.
4. **Animation duration:** default is each effect's own duration.
5. **Production image URL:** the image's URL on the website. It must be an absolute URL (`https://...`) or root-relative path (`/images/logo.png`). Relative paths like `images/logo.png` are not allowed: a `url()` inside a CSS variable resolves against the stylesheet's location, not the page's. If the user does not know it yet, use `/path/to/logo.png` as a placeholder and clearly remind them to replace it on delivery.

If the environment cannot ask questions (e.g. it runs unattended), use all defaults and list which defaults were used at the top of the reply.

### 3. Check compatibility

- `draw` chosen with a raster image: tell the user this effect needs SVG. Ask for an SVG file, or suggest `fill` or `shine` instead. Do not force it.
- `draw` chosen with an SVG: inline the SVG in the HTML, add `pathLength="1"` to every shape element, and give line-type elements (no fill) the attribute `fill="none"`. Convert any fill set via `style` or classes into attributes first.
- `shine` chosen: remind the user the image must be on the same domain, or its server must allow CORS. If the mask image fails to load, **the whole logo becomes invisible**, so they must confirm the logo appears after going live.
- `ring` chosen with a very wide image (aspect ratio above 2): warn that the ring will be large and suggest a square icon version instead.

### 4. Assemble the code from the templates

**Rule: copy the templates verbatim and only fill in the blanks.**

- Replace only `{{PLACEHOLDER}}` values and the CSS variables in the inline style of `#logo-loader`.
- Do not change class names, IDs, keyframes or JS logic, and do not add any library.
- Keep `loader.css` whole by default. To slim it down, you may only delete unused effect blocks between `=== effect: x ===` and `=== end: x ===`. The `base` and `reduced motion` blocks must always stay.

**Parameters and defaults:**

| Parameter | Where | Default |
|---|---|---|
| Effect | `class="ll ll--{{EFFECT}}"` | `pulse` |
| Image URL | `{{IMAGE_URL}}` (four places: preload, `--ll-img`, both `<img>`) | Required |
| Aspect ratio | `--ll-ratio` | Read from the image, otherwise `1/1` |
| Width | `--ll-width` | Aspect ratio ≤ 1.5 → `120px`; ≤ 3 → `200px`; > 3 → `280px`. Always write it as `min(Npx,70vw)` |
| Background color | `--ll-bg` | `#ffffff` |
| Animation duration | `--ll-duration` (add only if the user specified it) | Each effect's default |
| Accent color (ring, dots, draw lines) | `--ll-accent` (add only if the user specified it; the logo's main color is a good choice) | `#888888` |
| Image intrinsic size | `{{IMG_W}}`, `{{IMG_H}}` | If unknown, remove the `width` and `height` attributes entirely |
| Once per session | `oncePerSession` in the head part | `true` |
| Minimum display time | `minShow` in the head part | `800` (ms) |
| Maximum wait | `maxWait` in the head part | `8000` (ms) |

**Never embed the image as base64 in production code.** base64 is for previews only.

On a dark background, `--ll-track` (the ring's base circle) defaults to translucent black and will be invisible; change it to `rgba(255,255,255,.15)`.

### 5. Deliver in the fixed format

Whatever the platform, deliver in this format, with headings and explanations in the user's language:

1. **Parameter summary:** a table of effect, aspect ratio, width, background color, duration and image URL, marking which values are defaults.
2. **A. Paste inside `<head>`, as early as possible:** the assembled `loader-head.html`, with `loader.css` pasted into its `<style>`.
3. **B. Paste right after the opening `<body>` tag:** the assembled `loader.html`.
4. **C. Paste right before `</body>`:** `<script>` + the contents of `loader.js` + `</script>`.
5. **Placement notes:** place A, B and C where labelled. A must be inside `<head>` and its script must stay inline, never moved to an external file, or returning visitors may see the loader flash.
6. **Acceptance checklist:** include section "B. Browser acceptance" from `checklist.md` and ask the user to run it after going live. Each item in `checklist.md` is written in Chinese and English; output only the line in the user's language (for other languages, translate the English line), keeping the item numbers.

If the environment can write files, also save the three assembled parts as files (e.g. `logo-loader-head.html`, `logo-loader-body.html`, `logo-loader-footer.html`). If the environment can render previews, you may build a preview page using a base64 image, clearly labelled as a preview only.

### 6. Self-check before delivering

Before delivering, go through section "A. Code review" of `checklist.md` item by item; deliver only when every item passes. If a browser is available in the environment, also run "B. Browser acceptance".
