#!/usr/bin/env python3
"""Synchronise les données du tableau de bord avec le dépôt (stdlib uniquement).

  python3 dashboard/sync.py          # régénère dashboard/data/
  python3 dashboard/sync.py --check  # code 1 si quelque chose a dérivé
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "dashboard" / "data"
COPIES = {
    "win_bruteforce_4625.yml": ROOT / "rules" / "win_bruteforce_4625.yml",
    "sample_4625.json": ROOT / "exercises" / "01-lab-docker-github" / "evidence" / "sample_4625.json",
}
MISSION_DIRS = {"m1": "01-", "m2": "02-", "m3": "03-"}

HEAD = re.compile(r"^## (V\d+) — (.+?)\s*$")
QUESTION = re.compile(r"^\*\*(\d+)\.\*\*\s+(.+?)\s*$")
OPTION = re.compile(r"^- ([a-d])\) (.+?)\s*$")
ANSWER = re.compile(r"^> \*\*Réponse : ([a-d])\*\* — (.+?)\s*$")


def parse_quizzes(text):
    videos, video, question = [], None, None
    for line in text.splitlines():
        m = HEAD.match(line)
        if m:
            video = {"id": m.group(1), "title": m.group(2), "questions": []}
            videos.append(video)
            question = None
            continue
        if video is None:
            continue
        m = QUESTION.match(line)
        if m:
            n = int(m.group(1))
            question = {"id": "%s-Q%d" % (video["id"], n), "n": n, "prompt": m.group(2), "options": {}}
            video["questions"].append(question)
            continue
        if question is None:
            continue
        m = OPTION.match(line)
        if m:
            question["options"][m.group(1)] = m.group(2)
            continue
        m = ANSWER.match(line)
        if m:
            question["answer"] = m.group(1)
            question["explain"] = m.group(2)
    errors = []
    for v in videos:
        if not v["questions"]:
            errors.append(v["id"] + " : aucune question")
        for q in v["questions"]:
            if sorted(q["options"]) != ["a", "b", "c", "d"]:
                errors.append(q["id"] + " : options " + ",".join(sorted(q["options"])))
            if q.get("answer") not in q["options"]:
                errors.append(q["id"] + " : réponse manquante ou invalide")
            if not q.get("explain"):
                errors.append(q["id"] + " : explication manquante")
    if errors:
        raise SystemExit("Parsing de quiz_videos.md impossible :\n  " + "\n  ".join(errors))
    return {"videos": videos, "total": sum(len(v["questions"]) for v in videos)}


def build_sources():
    videos = {}
    for d in (ROOT / "videos").glob("V*"):
        if not d.is_dir() or not d.name[1:].isdigit():
            continue
        entry = {}
        srt = sorted(d.glob("*.srt"))
        if srt:
            entry["srt"] = srt[0].relative_to(ROOT).as_posix()
        if (d / "script.md").exists():
            entry["script"] = (d / "script.md").relative_to(ROOT).as_posix()
        if entry:
            videos[d.name] = entry
    missions = {}
    for mid, prefix in MISSION_DIRS.items():
        found = sorted(p for p in (ROOT / "exercises").glob(prefix + "*") if p.is_dir())
        if found:
            missions[mid] = found[0].relative_to(ROOT).as_posix() + "/"
    return {"videos": dict(sorted(videos.items(), key=lambda kv: int(kv[0][1:]))), "missions": missions}


def dump(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2) + "\n"


def main():
    check = "--check" in sys.argv[1:]
    drift = []

    for name, src in COPIES.items():
        dst = DATA / name
        want = src.read_bytes()
        if not dst.exists() or dst.read_bytes() != want:
            drift.append(name)
            if not check:
                dst.write_bytes(want)

    quizzes = parse_quizzes((ROOT / "quiz" / "quiz_videos.md").read_text(encoding="utf-8"))
    qpath = DATA / "quizzes.json"
    current = json.loads(qpath.read_text(encoding="utf-8")) if qpath.exists() else None
    if current != quizzes:
        drift.append("quizzes.json")
        if not check:
            qpath.write_text(dump(quizzes), encoding="utf-8")

    topics = json.loads((DATA / "topics.json").read_text(encoding="utf-8"))
    ids = [q["id"] for v in quizzes["videos"] for q in v["questions"]]
    missing = [i for i in ids if i not in topics]
    if missing:
        drift.append("topics.json (à compléter à la main : " + ", ".join(missing) + ")")

    sources = build_sources()
    spath = DATA / "sources.json"
    if not spath.exists() or json.loads(spath.read_text(encoding="utf-8")) != sources:
        drift.append("sources.json")
        if not check:
            spath.write_text(dump(sources), encoding="utf-8")

    print("%d questions, %d vidéos." % (quizzes["total"], len(quizzes["videos"])))
    if not drift:
        print("Données à jour.")
        return 0
    print(("Dérive détectée : " if check else "Mis à jour : ") + ", ".join(drift))
    if check:
        print("Lance : python3 dashboard/sync.py")
        return 1
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
