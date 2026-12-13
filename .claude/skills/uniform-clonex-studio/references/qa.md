# Release review and corrections

Review the saved artifact at delivery scale and full size beside the originals. Inspect small features individually. Images unavailable to vision, missing reference evidence, hidden required content and uncertain identity stay on hold. The Python helper validates records, hashes and aspect ratio. It cannot see a face or judge a composition.

## Fill review.json

Enter the actual tool, model or null, cost including unit or null, settings and actual attachment basenames in `sent_files` in sent order. Match the call record, not the proposed list. Set each `pass` to a boolean and give specific visual `evidence`. Use `outcome` to record what improved, remaining defects and any regression. Never auto-fill a passing verdict.

- **identity_ID**: follow each profile's lock, wardrobe, check and reject. Compare jaw, brows, sclera, iris, face markings, hair silhouette, mouth material, accessory count, clothing and expression. Look for blended or borrowed details. Report hidden optional details as unverified. Fail if a required cue cannot be checked.
- **count_positions**: trace people in order, depth, contact and gaze. Do not count the producer's hat or jacket motifs as people.
- **brief_text**: check every explicit constraint against the user's original intent. Transcribe text from the picture independently and compare character by character including case and punctuation. For no-copy requests look for invented labels or signatures.
- **framing**: check silhouette margins, ratio, dimensions, crop and text-safe areas. The helper enforces exact integer ratio. Check requested pixels and alpha separately.
- **anatomy**: follow neck to shoulders, each visible limb and finger, contact shadows and clothing boundaries. Reject merged hands, extra fingers, rigid ball joints, neck rings or open seams. Distinguish #15162's intentional wrist/elbow lines. Document all off-camera areas.
- **lighting_story**, **preservation**, **release**: evaluate focal hierarchy, light, material, read of the moment, edge artifacts and readiness at publication size. Compare every correct region to the prior best. Do not claim exact pixel preservation without a comparison.

## Repair

```sh
python -X utf8 -B scripts/studio.py judge RUN
python -X utf8 -B scripts/studio.py repair RUN NEW_RUN --limit 5 --focus 17474 --change "Lift the one halo clear of the red hair. Leave a band of sky below it." --keep "Keep faces, dot brows, all clothing, pose, colors and crop."
```

`judge` returns 0 on PASS, nonzero on HOLD or incomplete records. Fix record omissions before editing. Use the best frame as the base. Name the exact defect, region and visual target in English. Explicitly preserve what passed. Include each failed identity in focus. For placement changes specify which subjects can move. Submit the new request, run inspect on the new file, then repeat all checks. If corrections regress, keep the best file, include its path and the failed changes in the next plan and count all edits across branches. The helper caps a linear chain at three. Stop earlier for pass, no viable tool, no improvement or exhausted budget. Return unresolved work as a draft with failed checks. No new seed lottery.

For each private case record date, backend, shot, file hashes, exact prompts, costs, defects, change, result, uncertainty. Add only anonymized transferable findings to lessons, state sample count and confounders. Never promote a render to a canonical identity.
