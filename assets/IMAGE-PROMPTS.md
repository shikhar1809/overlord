# Image prompts

Generate these with any image model, save them in this folder under the file names below, then
uncomment the banner line at the top of the README. The brand colour used in the diagrams is
violet `#6D28D9`, with white and near-black `#1F2328`.

## 1. Logo — `assets/logo.png` (1024 × 1024)

> A minimal flat vector logo for a developer tool called "Overlord". A friendly, watchful eye
> merged with an open book: the upper eyelid is the curve of the book's open pages, and the pupil
> is a small glowing code bracket "< >". Bold, simple geometric shapes, thick even strokes, deep
> violet (#6D28D9) on a pure white background, one accent of soft lavender (#C4B5FD). No text,
> no gradients, no shadows, centred with generous padding, readable at 32 pixels, in the style of
> a modern open-source project icon.

Variant for dark backgrounds: same prompt, but "white and lavender shapes on a deep violet
(#2E1065) background".

## 2. README banner — `assets/banner.png` (1280 × 400)

> A wide, clean banner for an open-source developer tool. On the left, the bold wordmark
> "OVERLORD" in a geometric sans-serif, near-black (#1F2328), with the tagline underneath in a
> lighter weight: "Vibe code without losing the plot." On the right, a flat vector illustration:
> a laptop showing a code editor, and floating beside it three small cards — a speech-bubble
> card with a lightbulb, a quiz card with a checkmark, and a small map card with connected dots
> — linked to the laptop by thin dotted lines. Palette: white background, violet (#6D28D9),
> lavender (#C4B5FD), soft mint (#3FB68B) as the only accent. Lots of whitespace, flat
> illustration, no gradients, no photorealism, no extra text.

Image models often misspell words. If the wordmark comes out wrong, generate the illustration
alone ("no text") and add the wordmark and tagline yourself in Figma, Canva or similar.

## 3. Social preview — `assets/social-preview.png` (1280 × 640)

Shown when the repo link is shared. Upload it in the repo's **Settings → General → Social preview**.

> A 2:1 social card for an open-source tool called "Overlord". Deep violet (#2E1065) background
> with a subtle dot grid. Centred: the logo mark (a watchful eye merged with an open book, a
> code bracket for the pupil) in lavender and white, above the word "Overlord" in large white
> geometric sans-serif, and below it, smaller: "Claude builds your project. You learn how it
> works." Flat, minimal, high contrast, no photos, no extra text.

## 4. Optional: a real demo GIF — `assets/demo.gif`

Not an AI image: record your screen in Claude Code while asking for a small feature, so the
GIF shows a real Vibe Learn note appearing. Keep it under 20 seconds and 5 MB. Then add
`<img src="assets/demo.gif" alt="Overlord in action" width="100%">` under the first paragraph
of the README.
