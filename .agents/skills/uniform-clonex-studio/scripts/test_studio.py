"""Offline behavioral checks. Fixture verdicts only exercise the record gate."""
import json
import shutil
import uuid
import unittest
from pathlib import Path

import studio as s


class StudioTest(unittest.TestCase):
    def setUp(self):
        self.root = Path.cwd() / (".ucx-test-" + uuid.uuid4().hex)
        self.root.mkdir()
        self.addCleanup(shutil.rmtree, self.root)
        self.run = self.root / "draft"
        self.brief = self.root / "shot.json"
        self.shot = s.read(s.REF / "rooftop.json")
        self.image = s.ROOT / s.profile("9268")[0]["file"]

    def solo(self, ratio="1:1"):
        self.shot["cast"] = [{"id": "9268", "position": "center"}]
        self.shot["ratio"] = ratio
        s.write(self.brief, self.shot)
        s.prepare(self.brief, self.run)
        s.inspect(self.run, self.image)

    def fill_fixture(self, folder, fail=False):
        notes = s.read(folder / "review.json")
        notes.update(tool="fixture", settings="offline", outcome="exercise gate",
                     sent_files=[Path(r["path"]).name for r in s.read(folder / "plan.json")["refs"]])
        for k, row in notes["checks"].items():
            row.update({"pass": not (fail and k == "identity_9268"), "evidence": "unit test only"})
        (folder / "review.json").write_text(json.dumps(notes), encoding="utf8")
        return notes

    def test_order_and_capacity(self):
        s.write(self.brief, self.shot)
        with self.assertRaises(ValueError):
            s.prepare(self.brief, self.run, 4)
        self.assertFalse(self.run.exists())
        s.prepare(self.brief, self.run, 5)
        refs = s.read(self.run / "request.json")["referenced_image_paths"]
        self.assertEqual([Path(p).name for p in refs], [
            "15162-9023.png", "17474-15939.png", "15755-9245.png",
            "9268-2692.png", "17152-9927.png"])
        with self.assertRaises(FileExistsError):
            s.prepare(self.brief, self.run)

    def test_bad_cast(self):
        for n, ids in enumerate([[], ["2692"], ["9268", "9268"]]):
            self.shot["cast"] = [dict(id=i, position="left") for i in ids]
            brief = self.root / f"{n}.json"
            s.write(brief, self.shot)
            with self.assertRaises(ValueError):
                s.prepare(brief, self.run)

    def test_roles_and_existing_base(self):
        self.shot.update(base=str(self.image), change="Change the sky", focus=["15755"])
        self.shot["cast"][2]["body"] = True
        s.write(self.brief, self.shot)
        s.prepare(self.brief, self.run, 3)
        refs = s.read(self.run / "request.json")["referenced_image_paths"]
        self.assertEqual([Path(p).name for p in refs], [
            self.image.name, "15755-9245.png", "15755-body.webp"])

    def test_no_automatic_pass(self):
        self.solo()
        with self.assertRaises(ValueError):
            s.judge(self.run)
        notes = self.fill_fixture(self.run)
        self.assertEqual(s.judge(self.run), [])
        notes["sent_files"] = []
        (self.run / "review.json").write_text(json.dumps(notes), encoding="utf8")
        with self.assertRaises(ValueError):
            s.judge(self.run)
        self.fill_fixture(self.run)
        (self.run / "result.png").write_bytes(b"changed")
        with self.assertRaises(ValueError):
            s.judge(self.run)

    def test_ratio_blocks_otherwise_complete_review(self):
        self.solo("2:1")
        self.fill_fixture(self.run)
        self.assertEqual(s.judge(self.run), ["ratio"])

    def test_greeting_and_focus(self):
        self.shot["cast"] = [self.shot["cast"][3], self.shot["cast"][2]]
        self.shot.update(text="新年快樂", focus=["9268"])
        s.write(self.brief, self.shot)
        with self.assertRaises(ValueError):
            s.prepare(self.brief, self.run)
        del self.shot["focus"]
        good = self.root / "greeting.json"
        s.write(good, self.shot)
        s.prepare(good, self.run, 2)
        req = s.read(self.run / "request.json")
        self.assertEqual(req["prompt"].count("新年快樂"), 1)
        self.assertEqual([Path(p).name for p in req["referenced_image_paths"]],
                         ["9268-2692.png", "15755-9245.png"])

    def test_failed_identity_and_edit_cap(self):
        self.solo()
        self.fill_fixture(self.run, True)
        with self.assertRaises(ValueError):
            s.repair(self.run, self.root / "bad", "fix", "keep", 2, ["15755"])
        current = self.run
        for n in range(1, 4):
            dest = self.root / str(n)
            s.repair(current, dest, "fix", "keep", 2)
            self.assertEqual(s.read(dest / "plan.json")["round"], n)
            s.inspect(dest, self.image)
            self.fill_fixture(dest, True)
            current = dest
        with self.assertRaises(ValueError):
            s.repair(current, self.root / "four", "fix", "keep", 2)


if __name__ == "__main__":
    unittest.main()
