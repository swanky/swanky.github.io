# Direct one shot

Choose a focal point, a readable moment and the fewest props that make it legible. Record explicit count, positions from the viewer's side, action, crop, aspect, wording, forbidden elements, medium and deliverable in the private brief. If a constraint has no dedicated field, put it in preserve. Keep a separate note of optional choices. Check [prior trials](lessons.md) when deciding which risks to address.

| Shot | Decision before prompting | Visual check |
|---|---|---|
| Portrait | Use one face reference. Decide where the eyes look and what motivates the light. Leave space for folded ears, halo or hat. | Distinct brows, eye design, neck details and head outline at small size. |
| Group | Assign lanes, depth and facing to each person. Use shoulder overlap only where it helps depth. Stagger eye lines with height or pose. | Count heads in lanes, including both edges. Separate hairstyles, teeth, scarves and jewelry. |
| Greeting | Reserve a quiet rectangle with margins for exact copy. Balance a seasonal cue against the cast. | Proofread every character, punctuation and line break. Check greeting at delivery size. No invented slogan. |
| Story | Stage an action and a reaction. Attach the prop to one hand or a surface, name the contact point and lines of sight. | Can the viewer tell who acted and who noticed? Check fingers, gaze and occlusions. |
| Film still | Choose shot size and perspective, motivated key and one color contrast. Use silhouettes and atmosphere to direct attention. | Inspect shadow continuity, color shifts on eyes, tangencies and any fake letterbox bars. |

## Prompt template

Copy the structure of [rooftop.json](rooftop.json) to a new file. Use one cast entry per selected person. Fill the following with concrete decisions. The helper expands identity locks, input numbers and exclusions. Review the compiled English before submission.

```text
scene = place + time + one event + its visible consequence
cast[].id = display ID string
cast[].position = viewer-relative lane + depth + action/gaze
ratio = W:H
camera = shot scale + perspective + visibility + edge clearance + copy area
light = key direction and source + fill + palette + separation
style = original sculpted CloneX 3D by default + surface response by material
text = exact quoted lines, placement, contrast and alignment OR no text
preserve = explicit requirements and correct features to protect
avoid = likely errors for this cast and composition
```

Optional fields: `cast[].body: true` attaches that full-body plate. If capacity is tight use the body description in preserve and omit the optional plate. `cast[].wardrobe` specifies an approved costume for this shot. Avoid conflicting plate instructions. `extras: [{"path":"room.png","role":"architecture only, ignore people"}]` adds supporting files after portraits and plates. `transparent: true` requires alpha support and visual alpha verification. `base` and `change` together edit an existing result. File paths resolve relative to the brief.

For a series, save the approved frame, lens, palette, actor lanes, hand/prop contact and wardrobe per shot. For future motion work add entrance/exit poses and screen direction, then inspect start, transition and end frames for identity drift. This helper currently checks stills only.
