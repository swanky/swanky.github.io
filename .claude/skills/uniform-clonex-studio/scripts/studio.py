"""Local shot preparation and QA records. The host agent supplies vision and image tools."""
import argparse
import hashlib
import json
import re
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / "references"


def read(p):
    return json.loads(p.read_text(encoding="utf-8-sig"))


def write(p, data):
    with p.open("x", encoding="utf-8", newline="\n") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def require(ok, message):
    if not ok:
        raise ValueError(message)


def nonempty(v):
    return isinstance(v, str) and bool(v.strip())


def dimensions(p):
    with Image.open(p) as im:
        im.load()
        return im.size


def profile(i, body=True):
    cast = read(REF / "cast.json")["cast"]
    require(i in cast, f"Expected a CloneX display ID in {list(cast)}, got {i}")
    m = cast[i]
    p = read(REF / "profiles" / f"{i}.json")
    require((p["id"], p["token"]) == (i, m["token"]), f"Mapping mismatch #{i}")
    require(all(nonempty(p[k]) for k in ("lock", "wardrobe", "body", "reject", "vary", "check")), i)
    assets = [("", (2000, 2000))]
    if body:
        assets.append(("body_", (800, 1200)))
    for prefix, size in assets:
        f = ROOT / m[prefix + "file"]
        require(sha(f) == m[prefix + "sha256"] and dimensions(f) == size, f"Asset drift {f}")
    return m, p


def prepare(brief, folder, limit=None, repair=None):
    shot = read(brief)
    for key in ("scene", "camera", "light", "preserve", "ratio", "text", "style"):
        require(nonempty(shot[key]), f"Missing direction: {key}")
    require(re.fullmatch(r"[1-9]\d*:[1-9]\d*", shot["ratio"]), "Use W:H")
    cast = shot["cast"]
    ids = [c["id"] for c in cast]
    require(0 < len(ids) == len(set(ids)), "Empty or duplicate cast")
    refs, lines = [], []
    change = repair["change"] if repair else shot.get("change")
    base = repair["base"] if repair else shot.get("base")
    require(bool(base) == bool(change), "Editing requires both base and change")
    require(type(shot.get("transparent", False)) is bool, "transparent must be boolean")

    def attach(path, role):
        path = path.resolve(strict=True)
        refs.append({"path": path.as_posix(), "role": role, "sha256": sha(path)})
        return len(refs)

    if base:
        dimensions(brief.parent / base)
        attach(brief.parent / base, "edit target only, preserve all correct regions")
    focus = repair["focus"] if repair else shot.get("focus", ids)
    require(focus and (base or set(focus) == set(ids)), "Fresh generation needs all identities")
    require(set(focus) <= set(ids) and len(set(focus)) == len(focus), "Invalid repair focus")
    for c in cast:
        i = c["id"]
        m, p = profile(i, c.get("body", False))
        require(nonempty(c["position"]), f"Block #{i} explicitly")
        if i not in focus:
            lines.append(f"Freeze #{i} in Image 1, {c['position']}. {p['lock']}")
            continue
        n = attach(ROOT / m["file"], f"identity only for #{i}")
        outfit = c.get("wardrobe", p["wardrobe"])
        body = p["body"] if c.get("body") else ""
        require(type(c.get("body", False)) is bool and nonempty(outfit), f"Check wardrobe/body #{i}")
        lines.append(f"Image {n} = #{i} ONLY, {c['position']}. {p['lock']} {outfit} {body}".strip())
    for c in cast:
        if c.get("body") and c["id"] in focus:
            i = c["id"]
            m = read(REF / "cast.json")["cast"][i]
            attach(ROOT / m["body_file"], f"#{i} body proportions and outfit only, ignore face and style")
    for extra in shot.get("extras", []):
        require(nonempty(extra["role"]), "Reference needs a role")
        f = brief.parent / extra["path"]
        extra["path"] = f.resolve().as_posix()
        dimensions(f)
        attach(f, extra["role"])
    if limit is not None:
        require(len(refs) <= limit, f"Need {len(refs)} inputs, capacity {limit}. Do not drop identities.")
    roles = " | ".join(f"{n}: {r['role']}" for n, r in enumerate(refs, 1))
    locks = "\n".join(lines)
    edit = ""
    if base:
        edit = f"Edit Image 1 locally. Change only: {change}\nKeep: {repair['keep'] if repair else shot['preserve']}\n"
    prompt = (
        f"{edit}Scene: {shot['scene']}\n"
        f"Reference roles: {roles}. Ignore original portrait backdrops.\n"
        f"Identity lock: Exactly {len(ids)} adult characters, one per identity. Match facial geometry, "
        f"eyes, hair, accessories and expressions to each assigned image.\n{locks}\n"
        f"Spatial constraints: {shot['ratio']} aspect. {shot['camera']}\n"
        f"Lighting & palette: {shot['light']}\nStyle & surfaces: {shot['style']}\n"
        f"Typography: {shot['text']}\nPreservation constraints: {shot['preserve']}\n"
        "Avoid merged faces, swapped clothes, extra people or fingers, broken anatomy, "
        "ball joints, open sockets and unintended seams. " + shot.get("avoid", "")
    ).strip()
    if repair:
        frozen = [i for i in ids if i not in focus]
        prompt = (
            f"{edit}Input roles: {roles}. Original portraits are identity support only. "
            "Do not copy their backgrounds, crops or poses.\n"
            f"Target: {shot['ratio']} aspect, exactly {len(ids)} specified identities. "
            "Preserve all already-correct positions and unaffected regions of Image 1. "
            f"Preservation constraints: {shot['preserve']}\nTypography: {shot['text']}\n"
            + ("Freeze unchanged people: " + ", ".join("#" + i for i in frozen) if frozen else "")
        ).strip()
    request = dict(prompt=prompt, referenced_image_paths=[r["path"] for r in refs],
                   transparent_background=shot.get("transparent", False))
    folder.mkdir(parents=True, exist_ok=False)
    write(folder / "brief.json", shot)
    write(folder / "request.json", request)
    write(folder / "plan.json", dict(refs=refs, round=repair["round"] if repair else 0,
          repair=repair,
          request_sha256=sha(folder / "request.json"), brief_sha256=sha(folder / "brief.json")))
    print(f"{folder}: {len(refs)} references. Verify and attach in request.json order.")


def verify(folder):
    plan = read(folder / "plan.json")
    for name in ("brief", "request"):
        require(sha(folder / (name + ".json")) == plan[name + "_sha256"], f"{name} changed")
    for r in plan["refs"]:
        require(sha(Path(r["path"])) == r["sha256"], f"Changed input {r['path']}")
    request = read(folder / "request.json")
    require(request["referenced_image_paths"] == [r["path"] for r in plan["refs"]], "Plan order drift")
    return plan, read(folder / "brief.json")


def gates(shot):
    return ["identity_" + c["id"] for c in shot["cast"]] + [
        "count_positions", "brief_text", "framing", "anatomy", "lighting_story", "preservation", "release"]


def inspect(folder, source):
    plan, shot = verify(folder)
    w, h = dimensions(source)
    target = folder / ("result" + source.suffix.lower())
    if source.resolve() != target.resolve():
        require(not target.exists(), "Keep previous output")
        shutil.copyfile(source, target)
    write(folder / "output.json", dict(file=target.name, sha256=sha(target), width=w, height=h,
                                       source=source.resolve().as_posix(), round=plan["round"]))
    write(folder / "review.json", dict(tool="", model=None, cost=None, settings="", sent_files=[],
          checks={k: {"pass": None, "evidence": ""} for k in gates(shot)}, outcome=""))
    print(f"{target} {w}x{h}. Open output and originals, complete review.json visually.")


def judge(folder):
    plan, shot = verify(folder)
    result = read(folder / "output.json")
    image = folder / result["file"]
    require(sha(image) == result["sha256"] and result["round"] == plan["round"], "Output or round changed")
    w, h = dimensions(image)
    x, y = map(int, shot["ratio"].split(":"))
    notes = read(folder / "review.json")
    require(all(nonempty(notes[k]) for k in ("tool", "settings", "outcome")), "Missing run notes")
    require("model" in notes and "cost" in notes, "Use null for undisclosed model or cost")
    require(notes["sent_files"] == [Path(r["path"]).name for r in plan["refs"]],
            "Missing or misordered actual attachment record")
    failed = [] if w*y == h*x else ["ratio"]
    for k in gates(shot):
        check = notes["checks"][k]
        require(type(check["pass"]) is bool and nonempty(check["evidence"]), f"Unreviewed: {k}")
        if not check["pass"]:
            failed.append(k)
    print(f"{w}x{h} round {plan['round']} " + ("HOLD " + ", ".join(failed) if failed else "PASS"))
    return failed


def repair(folder, dest, change, keep, limit, focus=None):
    failed = judge(folder)
    plan = read(folder / "plan.json")
    require(failed and plan["round"] < 3, "Stop after pass or three corrections")
    require(nonempty(change) and nonempty(keep), "Specify correction and invariants")
    base = folder / read(folder / "output.json")["file"]
    selected = focus or [c["id"] for c in read(folder / "brief.json")["cast"]]
    require(all(key[9:] in selected for key in failed if key.startswith("identity_")),
            "Repair must reattach all failed identities")
    repair_info = dict(focus=selected, base=base.resolve().as_posix(), change=change, keep=keep,
                       failed=failed, round=plan["round"] + 1)
    prepare(folder / "brief.json", dest, limit, repair_info)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="cmd", required=True)
    sub.add_parser("check")
    for cmd, names in (("prepare", ["brief", "folder"]), ("inspect", ["folder", "source"]),
                       ("judge", ["folder"]), ("repair", ["folder", "dest"])):
        p = sub.add_parser(cmd)
        for name in names:
            p.add_argument(name, type=Path)
        if cmd in ("prepare", "repair"):
            p.add_argument("--limit", type=int)
        if cmd == "repair":
            p.add_argument("--change", required=True)
            p.add_argument("--keep", required=True)
            p.add_argument("--focus", nargs="+", help="Reattach these identities, freeze others in base")
    args = vars(parser.parse_args())
    cmd = args.pop("cmd")
    if cmd == "check":
        cast = read(REF / "cast.json")["cast"]
        require(len({v["token"] for v in cast.values()}) == len(cast) == 5, "Unexpected roster")
        for i in cast:
            print(f"#{i} -> token {profile(i)[0]['token']} OK")
    elif cmd == "judge":
        return int(bool(judge(**args)))
    else:
        {"prepare": prepare, "inspect": inspect, "repair": repair}[cmd](**args)
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, KeyError, TypeError) as e:
        raise SystemExit(f"STOP: {e}")
