---
name: uniform-clonex-studio
description: "Direct, generate, edit or visually review Uniform CloneX (UCX) character art. 用於史旺基的 CloneX 水手服團體、Bunny 邦妮、Sparky、引導者、造型師或製作人的單人寫真、多人合照、節慶賀圖、故事插畫與電影感劇照。涵蓋 CloneX #15755、#17474、#9268、#15162、#17152。單純查 NFT 資料、一般制服照與網站維護不啟用。"
---

# Uniform CloneX Studio

Work from this skill's directory, using a new **private** run directory outside the skill for each image. Resolve paths from this file, never from a hard-coded home. Python 3.9+ and Pillow with WebP support run the local helper. The host agent performs the visual work. For maintenance run `python -X utf8 -B scripts/test_studio.py` from a writable working directory using the absolute script path when necessary. For an audit only, use the existing image and [QA](references/qa.md), skip generation.

1. **Cast.** Read [cast.json](references/cast.json). Use display IDs, map explicit token IDs first. 正團 = 15755 / 17474 / 9268, 幕後 = 15162 / 17152. Read only the selected files in `references/profiles/<id>.json`. Open every selected 2000 px PNG with vision. Open the corresponding body plate for full figures. [Source rules](references/sources.md) govern conflicts. Never overwrite identity, mapping or assets without owner confirmation.
2. **Direct.** Translate intent into a visual plan per [direction](references/direction.md). Separate explicit requirements from choices. Prefer editing a strong existing image. Use [example brief](references/rooftop.json) as a schema, rewrite the content in English for the actual shot. Preserve requested text verbatim. Never pass through a raw request.
3. **Check capability and prepare.** Follow [host adapters](references/tools.md). Run `python -X utf8 -B scripts/studio.py prepare BRIEF RUN --limit N` using the actual file limit if known. Inspect `request.json` and `plan.json`. Attach actual image inputs in order. A plan alone is not a render. If files cannot reach a reference-capable tool, report the exact gap.
4. **Inspect.** Run `python -X utf8 -B scripts/studio.py inspect RUN OUTPUT_IMAGE`. Reopen the saved result with vision, compare to every original and check [QA](references/qa.md). Fill in `review.json` from observations and the actual call. Run `python -X utf8 -B scripts/studio.py judge RUN`. An identity error or unmet explicit requirement blocks acceptance regardless of art quality.
5. **Correct and deliver.** Use `repair` on failures, recheck everyone, stop on pass or after three edits. Deliver the selected image, prompt, actual inputs, settings, QA and limitations. Mark unresolved work HOLD. Do not publish. Record cases privately and distinguish repeatable evidence from hypotheses in [lessons](references/lessons.md).
