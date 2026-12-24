#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把〈軟體的八十年〉資料檔轉成軟體工程學習區的子頁。

用法：python -X utf8 tools/se-library/import.py [--src <rwa 的 software-engineering 資料夾>]

讀：<src>/軟體的八十年_資料.json（正本在 rwa repo，文字以那份為準）
    tools/se-library/extra.yml       本站自己寫的做法條目（正本沒有的），併進來一起產生
    tools/se-library/overrides.json  網站版要改的字（舊字對不上就停下來，代表正本改過）
    tools/se-library/photos.json     圖片登記表（tools/se-library/photos.py 產生）
寫：_se_library/<區>/<代號>.md       每則一頁，只有 front matter，版型是 _layouts/se-item.html
    _data/se_library/index.json      各區清單（索引頁與入口頁用）
    _data/se_library/glossary.json   名詞小字典
    _data/se_library/ai_views.json   「同一批人，現在怎麼看 AI」
    _data/se_library/generations.json「你是哪一代」
    _data/se_library/industry.json   業界怎麼做（來自 <src>/_build/data/industry.yml）
要改內容：改 rwa 的正本再重跑；只有網站要不同時才寫進 overrides.json，本站自己寫的條目改 extra.yml。不要直接改產出的檔案。
"""
import argparse
import json
import re
import shutil
import sys
from collections import OrderedDict
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
BASE = "/education/software-engineering/"
SECTION = {"event": "events", "person": "people", "tech": "techniques", "book": "books", "art": "articles", "play": "play"}
KIND_ZH = {"event": "事故與故事", "person": "人物", "tech": "做法", "book": "書", "art": "文章", "play": "動手玩"}
CELLS = {1: "想清楚要做什麼", 2: "寫出來", 3: "知道對不對", 4: "送上線", 5: "知道有沒有變好"}

# 每一種卡片要輸出的欄位（順序就是頁面順序由版型決定，這裡只負責白名單）
FIELDS = {
    "event": ["line", "what", "why", "lesson", "myth", "teach", "ans", "use", "note"],
    "person": ["tag", "line", "problem", "did", "deep", "myth", "today", "note"],
    "tech": ["en", "tag", "line", "like", "problem", "did", "deep", "myth", "when", "today", "note"],
    "book": ["en", "by", "level", "line", "problem", "did", "eg", "deep", "myth", "today", "use", "note"],
    "art": ["by", "line", "did", "eg", "deep", "use", "note"],
}


def load(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def paras(t):
    return [x.strip() for x in (t or "").split("\n") if x.strip()]


LONG = {"what", "why", "lesson", "myth", "teach", "ans", "use", "problem", "did", "deep", "today", "when", "like", "eg", "hook", "play", "idea", "yet", "say", "core", "after"}


def split_long(t, limit=95):
    """已經分好的段照舊；一段超過約 95 字就在句尾分段。只切開，不改字。"""
    if "\n" in t:
        return [y for x in paras(t) for y in split_long(x, limit)]
    out, now = [], ""
    for s in re.findall(r"[^。？！]*[。？！][」』）]*|[^。？！]+$", t):
        if now and len(now) + len(s) > limit:
            out.append(now)
            now = ""
        now += s
    if now:
        if out and len(now) < 22:
            out[-1] += now
        else:
            out.append(now)
    assert "".join(out) == t, t
    return out


def first_year(y):
    m = re.search(r"\d{4}", y or "")
    return int(m.group()) if m else 9999


def cut(text, limit):
    """在斷句處截短，給 description 用。整句放得下就停在句號；太短就停在逗號、補刪節號。"""
    text = re.sub(r"\s+", " ", text.replace("\n", "")).strip()
    if len(text) <= limit:
        return text
    best = ""
    for m in re.finditer(r"[^。？！]*[。？！][」』）]?", text):
        if len(best) + len(m.group()) > limit:
            break
        best += m.group()
    if len(best) >= limit * 0.6:
        return best
    part = text[: limit - 1]
    n = max(part.rfind(c) for c in "，；：、。")
    return part[:n] + "…" if n > limit * 0.5 else part + "…"


def width(t):
    """中文字算 1，英數與空白算 0.5，用來估搜尋結果標題會不會被切掉。"""
    return sum(1 if ord(c) > 0x2E7F else 0.5 for c in t)


# ── 相關條目：先收正本標好的，再看文字裡提到誰 ─────────────────────
STOP = {"event": {"moth", "nato", "chicken"}}


def aliases(i):
    k, n = i["kind"], i["name"]
    out = set()
    if k == "person":
        for one in re.split(r"、|與| and ", re.sub(r"（.*?）", "", n)):
            one = one.strip()
            if re.search(r"[A-Za-z]", one):
                last = one.split()[-1]
                out.add(one)
                if len(last) >= 5 and last not in {"Clark", "Hoare", "Johnson", "Raymond"}:
                    out.add(last)
        out |= {"rod-johnson": {"Rod Johnson"}, "hoare": {"Tony Hoare", "霍爾"}, "turing": {"圖靈"}, "matz": {"Matz"}, "dhh": {"DHH"}, "joy": {"Bill Joy"}, "kay": {"Alan Kay"}, "gray": {"Jim Gray"}, "lea": {"Doug Lea"}, "codd": {"Codd"}, "pike": {"Rob Pike"}, "cook": {"Richard Cook"}, "dean": {"Jeff Dean", "Dean 和"}, "beck": {"Beck"}, "eich": {"Eich"}, "north": {"Dan North"}, "evans": {"Eric Evans", "Evans 的"}, "gates": {"Bill Gates"}, "jobs": {"Steve Jobs", "Jobs"}}.get(i["id"], set())
    elif k == "tech":
        out |= {
            "jvm": {"虛擬機"}, "gc": {"垃圾回收"}, "types": {"型別系統"}, "iterative": {"螺旋模型"}, "example-mapping": {"BDD", "Example Mapping"},
            "bounded-context": {"限界上下文"}, "adr": {"ADR"}, "information-hiding": {"資訊隱藏", "深模組"}, "version-control": {"Git "}, "refactoring": {"重構"},
            "patterns": {"設計模式"}, "microservices": {"微服務"}, "strangler-fig": {"絞殺榕"}, "tdd": {"TDD", "測試驅動開發"}, "ci": {"持續整合"},
            "code-review": {"程式碼審查"}, "mutation-property": {"性質測試", "變異測試"}, "formal-methods": {"形式化方法", "形式驗證", "TLA+"}, "continuous-delivery": {"持續交付", "部署管線"},
            "feature-flags": {"功能開關"}, "containers-iac": {"容器", "Docker"}, "supply-chain": {"SBOM", "軟體成分表", "供應鏈"}, "error-budget": {"錯誤預算"}, "observability": {"可觀測性"},
            "hexagonal": {"六角架構"}, "transactions": {"隔離等級"}, "saga": {"Saga"}, "idempotency": {"冪等"}, "cap": {"CAP", "最終一致"}, "fallacies": {"錯誤假設"},
            "tail-latency": {"p99", "尾端延遲"}, "end-to-end": {"端到端"}, "blameless": {"不究責"}, "twelve-factor": {"十二要素"}, "context-eng": {"脈絡工程"},
            "harness-eng": {"駕馭工程"}, "sdd": {"規格驅動"}, "evals": {"評測"}, "lethal": {"致命三要素"}, "di": {"依賴注入"}, "delta-debugging": {"系統化除錯", "Delta debugging"},
            "threat-modeling": {"威脅建模"}, "rag": {"RAG"},
            "impact-mapping": {"影響地圖"}, "event-storming": {"事件風暴"}, "story-mapping": {"故事地圖"}, "decision-table": {"決策表"}, "value-stream": {"價值流"},
            "risk-tiers": {"爆炸半徑", "單向門"}, "accountable": {"道德潰縮區"}, "keep-practicing": {"認知負債"},
        }.get(i["id"], set())
    elif k == "book":
        out.add(re.sub(r"（.*?）", "", n))
        out |= {"mythical-man-month": {"人月神話"}, "knr": {"K&R"}, "phoenix": {"鳳凰專案"}, "cathedral": {"大教堂與市集"}, "ddd": {"領域驅動"}}.get(i["id"], set())
        out -= {"Refactoring", "Continuous Delivery", "Design Patterns", "Inspired", "Vibe Coding", "Test-Driven Development"}
    elif k == "event":
        out |= {
            "mariner1": {"水手一號"}, "nato": {"北約"}, "apollo": {"阿波羅"}, "therac": {"Therac"}, "morris": {"Morris 蠕蟲", "Morris"}, "att": {"AT&T"}, "patriot": {"愛國者"},
            "pentium": {"Pentium"}, "ariane": {"亞利安"}, "mco": {"火星氣候"}, "y2k": {"千禧蟲"}, "horizon": {"Horizon"}, "snowbird": {"敏捷宣言", "Snowbird"},
            "chicken": {"香雞排"}, "knight": {"Knight Capital"}, "hcgov": {"HealthCare.gov"}, "heartbleed": {"Heartbleed"}, "leftpad": {"left-pad"}, "gitlab": {"GitLab"}, "s3": {"S3 "},
            "max": {"737 MAX"}, "solarwinds": {"SolarWinds"}, "fb21": {"Facebook 從"}, "log4shell": {"Log4j", "Log4Shell"}, "oracle-google": {"Oracle"}, "xz": {"xz"},
            "crowdstrike": {"CrowdStrike"}, "replit": {"Replit"}, "shai": {"Shai-Hulud"}, "cf25": {"Cloudflare"}, "copilot-preview": {"Copilot"}, "devopsdays": {"DevOpsDays"}, "web-free": {"CERN"},
        }.get(i["id"], set())
    else:
        out |= {"raft": {"Raft"}, "paxos": {"Paxos"}, "dynamo": {"Dynamo："}, "dapper": {"Dapper"}, "metr": {"METR"}, "swebench": {"SWE-bench"}, "attention": {"Transformer", "Attention Is All You Need"}, "tail": {"The Tail at Scale"}, "tarpit": {"Out of the Tar Pit"}}.get(i["id"], set())
    return {a for a in out if a}


TEXT_FIELDS = ["tag", "line", "like", "problem", "did", "deep", "myth", "when", "today", "use", "eg", "what", "why", "lesson", "teach", "ans", "note", "pro", "by"]


def body(i):
    return "\n".join(str(i.get(f, "")) for f in TEXT_FIELDS)


def relations(items, data, manual):
    by = {i["key"]: i for i in items}
    text = {i["key"]: body(i) for i in items}
    alias = {i["key"]: aliases(i) for i in items}
    score = {k: {} for k in by}

    def add(a, b, s):
        if a in by and b in by and a != b:
            score[a][b] = score[a].get(b, 0) + s

    for a, t in text.items():
        for b, al in alias.items():
            if a != b and any(x in t for x in al):
                add(a, b, 6)
                add(b, a, 4)
    # 作者 ↔ 書、文章
    for i in items:
        if i["kind"] in ("book", "art"):
            for p in items:
                if p["kind"] == "person" and any(len(x) > 4 and x in (i.get("by") or "") for x in alias[p["key"]]):
                    add(i["key"], p["key"], 9)
                    add(p["key"], i["key"], 9)
    for d in data["deep"]["items"] + [data["start"]["try"]]:
        keys = [k for k in d.get("read", []) + d.get("back", []) if k in by]
        for a in keys:
            for b in keys:
                add(a, b, 1)
    for a, bs in manual.items():
        for n, b in enumerate(x for x in bs if not x.startswith("play-")):
            if b not in by:
                sys.exit(f"overrides.related：{a} 指到不存在的 {b}")
            add(a, b, 30 - n)
    out = {}
    for a, s in score.items():
        ka = by[a]["kind"]
        same = [i["key"] for i in items if i["kind"] == ka and i["key"] != a and (i.get("cell") and i.get("cell") == by[a].get("cell") or i.get("group") == by[a].get("group"))]
        ranked = sorted(s, key=lambda b: (-s[b], b))
        pick, count = [], {}
        for b in ranked:
            kb = by[b]["kind"]
            if count.get(kb, 0) >= 3:
                continue
            pick.append(b)
            count[kb] = count.get(kb, 0) + 1
            if len(pick) == 6:
                break
        for b in same:
            if len(pick) >= 3:
                break
            if b not in pick:
                pick.append(b)
        out[a] = pick
    return out


def replace_in(v, old, new):
    """把欄位裡的一段字換掉；欄位可能是字串、清單或小物件。"""
    if isinstance(v, str):
        return v.replace(old, new)
    if isinstance(v, list):
        return [replace_in(x, old, new) for x in v]
    if isinstance(v, dict):
        return {k: replace_in(x, old, new) for k, x in v.items()}
    return v


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=str(ROOT.parent / "rwa" / "research" / "software-engineering"))
    args = ap.parse_args()
    data = load(Path(args.src) / "軟體的八十年_資料.json")
    over = load(HERE / "overrides.json")
    photos = load(HERE / "photos.json") if (HERE / "photos.json").exists() else {}
    # 本站自己寫的條目：排在同一組的哪一則前面用 before 指定，沒寫就接在最後
    extra = yaml.safe_load((HERE / "extra.yml").read_text(encoding="utf-8"))
    for i in extra["items"]:
        i.update(kind="tech", key="tech-" + i["id"], updated=extra["updated"])
        keys = [x.get("key") for x in data["items"]]
        if i["key"] in keys:
            sys.exit(f"extra.yml：正本已經有 {i['key']}，請確認要留哪一份")
        data["items"].insert(keys.index("tech-" + i["before"]) if i.get("before") else len(keys), i)
    items = [i for i in data["items"] if i["kind"] in FIELDS]

    # 網站版改字：每一條都要對得上正本，對不上就停
    used = set()
    for key, fields in over["text"].items():
        i = next((x for x in items if x["key"] == key), None)
        if not i:
            sys.exit(f"overrides：正本沒有 {key}")
        for f, pairs in fields.items():
            for old, new in pairs:
                if old not in (i.get(f) or ""):
                    sys.exit(f"overrides：{key}.{f} 找不到「{old}」，正本可能改過，請重新確認")
                i[f] = i[f].replace(old, new)
                used.add(key)

    # 網站版補的欄位：正本沒有才補；正本後來有了就停，改用 text
    for key, fields in over["add"].items():
        i = next((x for x in items if x["key"] == key), None)
        if not i:
            sys.exit(f"overrides.add：正本沒有 {key}")
        for f, v in fields.items():
            if f not in FIELDS[i["kind"]] or i.get(f):
                sys.exit(f"overrides.add：{key}.{f} 不能補（欄位名稱不對，或正本已經有了）")
            i[f] = v
            used.add(key)

    # AI 看法的改字：同一段會出現在總覽頁和人物頁，所以改在源頭
    says = {v["id"]: v for g in data["ai_views"]["groups"] for v in g["items"]}
    for ident, pairs in over["say"].items():
        for old, new in pairs:
            hit = [f for f in ("say", "t", "t2") if old in says[ident].get(f, "")]
            if not hit:
                sys.exit(f"overrides.say：{ident} 找不到「{old}」")
            for f in hit:
                says[ident][f] = says[ident][f].replace(old, new)

    for key in list(over["sources"]):
        if not any(i["key"] == key for i in items):
            sys.exit(f"overrides.sources：正本沒有 {key}")
    for ident in over["zh"]:
        if not any(i["key"] == "book-" + ident for i in items):
            sys.exit(f"overrides.zh：正本沒有這本書 {ident}")

    # 連結名稱要補一句提醒的（例如要註冊才看得到），照網址改，條目和 AI 看法一起改
    for u, t in over["retitle"].items():
        hits = [s for i in items for s in i["sources"] if s["url"] == u] + [v for v in says.values() if u in (v.get("u"), v.get("u2"))]
        if not hits:
            sys.exit(f"overrides.retitle：沒有用到 {u}")
        for h in hits:
            h["title" if "url" in h else "t2" if h.get("u2") == u else "t"] = t

    rel = relations(items, data, over.get("related", {}))
    url = {i["key"]: f"{BASE}{SECTION[i['kind']]}/{i['id']}/" for i in items}
    name = {i["key"]: i["name"] for i in items}
    line = {i["key"]: i["line"] for i in items}
    play = [dict(data["start"]["try"], id="last-seat", q=data["start"]["try"]["title"], w="last")] + data["deep"]["items"]
    play_url = {("play-" + p["id"]): f"{BASE}play/{p['id']}/" for p in play}

    def pic(key, small=True):
        p = photos.get(key)
        if not p:
            return None
        return {k: p[k] for k in ("s", "sw", "sh", "pos", "alt", "type", "fit") if k in p} if small else p

    def kt(key, title):
        """標題可以換行的位置，用｜分開；沒寫的標題不處理。"""
        t = over["kt"].get(key)
        if t and t.replace("｜", "") != title:
            sys.exit(f"overrides.kt：{key} 的分段和標題對不上：{t}")
        return t

    # 哪一則條目和哪一題互動有關（正本 deep.read／back，加上手動指定的）
    plays_of = {}
    for p in play:
        for b in p.get("read", []) + (p.get("back") or []):
            plays_of.setdefault(b, []).append(p["id"])
    for a, bs in over.get("related", {}).items():
        for b in reversed([x[5:] for x in bs if x.startswith("play-")]):
            L = plays_of.setdefault(a, [])
            if b in L:
                L.remove(b)
            L.insert(0, b)
    play_q = {p["id"]: p["q"] for p in play}

    def link(key):
        k = key.split("-", 1)[0]
        d = {"k": KIND_ZH.get(k, ""), "t": name[key], "u": url[key], "d": line[key]}
        p = pic(key)
        if p:
            d["img"] = p
        else:
            d["m"] = mono(name[key])
        return d

    # 入口頁用到、正本字典沒收的詞，由網站這邊補
    glossary = dict(data["glossary"])
    for w, g in over["glossary"].items():
        if w in glossary:
            sys.exit(f"overrides.glossary：正本已經有「{w}」，請拿掉網站這邊的")
        glossary[w] = g["d"]
    gkeys = sorted(glossary, key=len, reverse=True)
    grx = re.compile("|".join(re.escape(k) + (r"(?![A-Za-z0-9])" if re.search(r"[A-Za-z0-9]$", k) else "") for k in gkeys))

    def terms(*texts):
        found = OrderedDict()
        for t in texts:
            for m in grx.finditer(t or ""):
                w = m.group()
                if re.match(r"[A-Za-z0-9]", w) and m.start() and re.match(r"[A-Za-z0-9]", t[m.start() - 1]):
                    continue
                found.setdefault(w, glossary[w])
        return found

    def split_terms(main, deep):
        """正文會遇到的詞，和只在「往深一層」才會遇到的詞，分開列。"""
        a = terms(*main)
        b = terms(*deep)
        return [{"t": t, "d": d} for t, d in a.items()], [{"t": t, "d": d} for t, d in b.items() if t not in a]

    out_dir = ROOT / "_se_library"
    if out_dir.exists():
        shutil.rmtree(out_dir)
    views = {}
    for g in data["ai_views"]["groups"]:
        for v in g["items"]:
            views["person-" + v["id"]] = dict(v, g=g["t"])

    index = {}
    seen_at = {}  # 名詞 → 哪幾頁的正文用到它
    order = {
        "event": sorted([i for i in items if i["kind"] == "event"], key=lambda i: first_year(i["year"])),
    }
    for k in ("person", "tech", "book", "art"):
        groups = over["order"][k]
        L = [i for i in items if i["kind"] == k]
        missing = {i["group"] for i in L} - set(groups)
        if missing:
            sys.exit(f"overrides.order.{k} 少了：{missing}")
        order[k] = sorted(L, key=lambda i: (groups.index(i["group"]), L.index(i)))

    def write(section, ident, fm):
        p = out_dir / section / f"{ident}.md"
        p.parent.mkdir(parents=True, exist_ok=True)
        rows = [f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in fm.items() if v not in (None, "", [], {})]
        p.write_text("---\n" + "\n".join(rows) + "\n---\n", encoding="utf-8", newline="\n")

    def share(fm, sec):
        """社群分享圖一區一張，放在 assets/img/se-library/og/。"""
        img = "books" if sec == "articles" else sec
        if (ROOT / "assets" / "img" / "se-library" / "og" / f"{img}.jpg").exists():
            fm["og_image"] = f"/assets/img/se-library/og/{img}.jpg"
            fm["og_image_width"], fm["og_image_height"], fm["og_image_alt"] = 1200, 630, over["og_alt"][sec]

    seo = over.get("seo", {})
    for k, L in order.items():
        sec = SECTION[k]
        index[sec] = []
        for n, i in enumerate(L):
            key = i["key"]
            fm = OrderedDict(kind=k, key=key, title=i["name"], kt=kt(key, i["name"]))
            fm["seo_title"] = seo.get(key, {}).get("title") or default_title(i)
            fm["description"] = seo.get(key, {}).get("description") or default_desc(i)
            fm["year"] = i.get("year")
            fm["group"] = over["group_names"].get(k, {}).get(i["group"], i["group"])
            if i.get("cell"):
                fm["cell"] = i["cell"]
            for f in FIELDS[k]:
                if i.get(f):
                    fm[f] = split_long(i[f]) if f in LONG else i[f]
            if i.get("pro"):
                fm["pro"] = paras(i["pro"])
            if i.get("free"):
                fm["free"] = i["free"]
            ph = pic(key, small=False)
            if k == "event":
                n_, t_ = over["fact"][i["id"]]
                fm["fact"] = {"n": n_, "t": t_}
            if ph:
                fm["photo"] = dict(ph, cap=ph.get("cap") or i.get("cap")) if (ph.get("cap") or i.get("cap")) else ph
            if key in views:
                v = views[key]
                fm["ai_view"] = {x: v[x] for x in ("when", "kind", "say", "t", "u", "t2", "u2", "who") if v.get(x)}
            fm["related"] = [link(b) for b in rel[key]]
            fm["plays"] = [{"t": play_q[x], "u": play_url["play-" + x], "d": over["play"][x]["card"], "w": next(p.get("w", p["id"]) for p in play if p["id"] == x)} for x in plays_of.get(key, [])[:2]]
            # 網站版補的出處接在正本後面；同一個網址只留第一筆
            fm["sources"] = list({s["u"].rstrip("/"): s for s in reversed([{"t": s["title"], "u": s["url"]} for s in i["sources"]] + over["sources"].get(key, []))}.values())[::-1]
            if k == "book" and i["id"] in over["zh"]:
                fm["zh"] = over["zh"][i["id"]]
            # 書名用中文的，另外標出英文原名（其他書的 en 是副標題）
            if k == "book" and i.get("en") and not re.match(r"[A-Za-z0-9]", i["name"]):
                fm["orig"] = i["en"]
            # 導覽列「搜尋全站」用的別名：英文名、中文譯名、台灣版書名（assets/data/site-pages.json 會讀）
            alias = [i.get("en"), fm.get("zh", {}).get("t")] + (over["find"].get(i["id"], "").split() if k == "person" else [])
            if any(alias):
                fm["aliases"] = [a for a in alias if a]
            fm["gl"], fm["glp"] = split_terms([str(i.get(f, "")) for f in TEXT_FIELDS if f != "pro"], [i.get("pro", "")])
            fm["updated"] = i.get("updated") or data["updated"]
            if n:
                fm["prev_item"] = {"t": L[n - 1]["name"], "u": url[L[n - 1]["key"]]}
            if n + 1 < len(L):
                fm["next_item"] = {"t": L[n + 1]["name"], "u": url[L[n + 1]["key"]]}
            share(fm, sec)
            write(sec, i["id"], fm)
            row = {"key": key, "id": i["id"], "t": i["name"], "y": i.get("year"), "l": i["line"], "g": fm["group"], "u": url[key]}
            for f in ("tag", "en", "by", "level", "cell", "like"):
                if i.get(f):
                    row[f] = i[f]
            if fm.get("fact"):
                row["fact"] = fm["fact"]
            if key in over["lead"]:
                row["lead"] = True
            for n_, g in [(0, g) for g in fm["gl"]] + [(9, g) for g in fm["glp"]]:
                seen_at.setdefault(g["t"], []).append((n_ + ("tech", "event", "book", "person", "art").index(k), i["name"], url[key]))
            if k == "tech":
                row["as"] = over["as"][i["id"]]
            if not pic(key):
                row["m"] = mono(i["name"])
            if k == "book" and i["id"] in over["zh"]:
                row["zh"] = over["zh"][i["id"]]["t"]
            if fm.get("orig"):
                row["orig"] = fm["orig"]
            if k == "person" and i["id"] in over["find"]:
                row["find"] = over["find"][i["id"]]  # 中文譯名與代表作，只給搜尋用，不顯示
            if i.get("free"):
                row["free"] = True
            p = pic(key)
            if p:
                row["img"] = dict(p, **{x: fm["photo"][x] for x in ("l", "lw", "lh", "lp", "cap") if fm["photo"].get(x)}) if k in ("event", "tech") else p
                if photos[key].get("obj"):
                    row["obj"] = True
            index[sec].append(row)

    # 動手玩：十題
    index["play"] = []
    for n, p in enumerate(play):
        key = "play-" + p["id"]
        w = p.get("w", p["id"])
        fm = OrderedDict(kind="play", key=key, title=p["q"], kt=kt(key, p["q"]), widget=w)
        o = over["play"][p["id"]]
        fm["seo_title"] = o["title"]
        fm["description"] = o["description"]
        for f in ("dig", "hook", "play", "idea", "use", "yet", "say", "core", "after"):
            if p.get(f):
                fm[f] = p[f]
        for f in list(fm):
            if f in LONG:
                fm[f] = split_long(fm[f])
        fm["proof"] = p.get("proof")
        fm["more"] = paras(p.get("more"))
        fm["open"] = [{x: y[x] for x in ("s", "d") if y.get(x)} for y in p.get("open", [])]
        for f, old, new in o.get("text", []):
            if old not in json.dumps(fm[f], ensure_ascii=False):
                sys.exit(f"overrides.play.{p['id']}.{f} 找不到「{old}」")
            fm[f] = replace_in(fm[f], old, new)
        fm["related"] = [link(b) for b in p.get("read", []) + p.get("back", []) if b in url][:6]
        fm["sources"] = [{"t": s["t"], "u": s["u"]} for s in p.get("src", []) + o.get("src", [])]
        fm["gl"], fm["glp"] = split_terms(["".join(fm.get(f, [])) for f in ("hook", "play", "idea", "use", "yet", "after")], ["".join(fm.get(f, [])) for f in ("say", "core")] + (p.get("proof") or []) + [p.get("more", "")] + [x["d"] for x in p.get("open", [])])
        fm["updated"] = data["updated"]
        if n:
            fm["prev_item"] = {"t": play[n - 1]["q"], "u": play_url["play-" + play[n - 1]["id"]]}
        if n + 1 < len(play):
            fm["next_item"] = {"t": play[n + 1]["q"], "u": play_url["play-" + play[n + 1]["id"]]}
        share(fm, "play")
        for n_, g in [(5, g) for g in fm["gl"]] + [(14, g) for g in fm["glp"]]:
            seen_at.setdefault(g["t"], []).append((n_, p["q"], play_url[key]))
        write("play", p["id"], fm)
        index["play"].append({"key": key, "id": p["id"], "t": p["q"], "l": o["card"], "w": w, "u": play_url[key], "dig": o.get("dig", p.get("dig"))})

    dd = ROOT / "_data" / "se_library"
    dd.mkdir(parents=True, exist_ok=True)

    def dump(fn, obj):
        (dd / fn).write_text(json.dumps(obj, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")

    dump("index.json", index)
    # 名詞依「出現在幾頁」排，最常遇到的在前面
    dump("glossary.json", [{"t": t, "d": d, "n": len(seen_at.get(t, [])), "at": [{"t": n, "u": u} for _, n, u in sorted(seen_at.get(t, []))[:3]] or [{"t": n, "u": u} for n, u in over["glossary"].get(t, {}).get("at", [])]} for t, d in sorted(glossary.items(), key=lambda x: -len(seen_at.get(x[0], [])))])

    def swap(obj, pairs, name_):
        """網站版改寫：把正本裡「編者」「事件區」這類說法換成網站上看得懂的。每一條都要用到。"""
        t = json.dumps(obj, ensure_ascii=False)
        for old, new in pairs:
            if old not in t:
                sys.exit(f"overrides.{name_} 找不到「{old}」")
            t = t.replace(old, new)
        return json.loads(t)

    av = swap({k: v for k, v in data["ai_views"].items() if k != "groups"}, over["ai_views"], "ai_views")
    av["groups"] = [{"t": g["t"], "items": [dict({x: v[x] for x in v if x != "id"}, name=v.get("who") or name.get("person-" + v["id"], v["id"]), u0=url.get("person-" + v["id"]), img=None if photos.get("person-" + v["id"], {}).get("obj") else pic("person-" + v["id"])) for v in g["items"]]} for g in data["ai_views"]["groups"]]
    dump("ai_views.json", av)
    # 入口頁專用的照片（代號 door-…），沒有自己的單則頁，出處寫在入口頁
    dump("doors.json", {k: v for k, v in photos.items() if k.startswith("door-")})
    gen = swap(data["generations"], over["generations"], "generations")
    for g in gen["items"]:
        g["read"] = [link(b) if b in url else {"k": "動手玩", "t": play_q[b[5:]], "u": play_url[b], "d": over["play"][b[5:]]["card"], "w": next(p.get("w", p["id"]) for p in play if p["id"] == b[5:])} for b in g["read"] if b in url or b in play_url]
    gen["sources"] = [{"t": x["t"], "u": x["u"]} for x in data["path"]["gsrc"]]
    dump("generations.json", gen)
    ind = swap(yaml.safe_load((Path(args.src) / "_build" / "data" / "industry.yml").read_text(encoding="utf-8")), over["industry"], "industry")
    for g in ind["groups"]:
        g["items"] += over["industry_add"].get(g["id"], [])
    dump("industry.json", ind)
    print({k: len(v) for k, v in index.items()}, "詞", len(glossary), "改字", len(used), "有圖", sum(1 for k in url if k in photos), "/", len(url))


def mono(title):
    """沒有照片的條目，清單小圖放兩個字的縮寫：英文取兩個主要單字的字首，中文取前兩個字。"""
    t = re.split(r"[（：]", title)[0].strip()
    if not re.match(r"[A-Za-z0-9]", t):
        return "？" if t.startswith("為什麼") else t[0] if re.match(r".[ A-Za-z]", t) else t[:2]
    w = re.findall(r"[A-Za-z0-9]+", t)
    if w[0].isupper() and 2 < len(w[0]) <= 5:
        return w[0]
    w = [x for x in w if x.lower() not in ("the", "a", "an", "of", "and", "to", "in", "as", "at", "by", "for", "on", "is")] or w
    return (w[0][0] + w[1][0]).upper() if len(w) > 1 else w[0] if len(w[0]) <= 6 else w[0][0]


def default_title(i, limit=34):
    n, k = i["name"], i["kind"]
    short = re.sub(r"（.*?）", "", n)
    head = {"event": f"{n}（{i['year'].replace(' ', '')}）", "person": short, "tech": n, "book": f"《{short}》", "art": f"〈{short}〉"}[k]
    tail = {"event": "發生了什麼", "person": "做了什麼", "tech": "是什麼、什麼時候用", "book": "這本書在講什麼", "art": "這篇在講什麼"}[k]
    parts = re.findall(r"[^，。？！]+[，。？！]?", i["line"])
    line = ""
    for x in parts:
        if width(head + "：" + line + x) > limit + 0.5:
            break
        line += x
    line = line.rstrip("，。")
    return f"{head}：{line}" if width(line) >= 6 else head + tail


def default_desc(i):
    k = i["kind"]
    if k == "event":
        return cut(i["what"] + i["why"], 80)
    if k == "person":
        return cut(i["did"] + i["deep"], 80)
    if k == "tech":
        return cut(i["line"] + i["did"], 80)
    return cut(i["line"] + i["did"], 80)


if __name__ == "__main__":
    main()
