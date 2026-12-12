"""The S12 website publication, canonical lesson, and S13 boundary."""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from hashlib import sha256
from html import unescape
from itertools import product
from pathlib import Path

import pytest

from scripts.journey_snapshots import (
    S12_HILL,
    S12_RIVER,
    SESSIONS_BY_ID,
    canonical_command,
    published_sessions,
    runtime_digest,
    runtime_pin,
)
from tests.test_journey_map import probe as map_probe
from tests.test_python_journey import assert_steps, probe, source_steps, visible

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "course4teen-website"
SLIDES = WEB / "app/students/slides/s12/page.tsx"
STUDENT = ROOT / "lessons/sessions/s12/student"
PUBLISHED = [f"S{i:02}" for i in range(1, 13)]
LOCATION = "Storm Rescue Signals · Moonlit Ridge"
STARTER = "return river_on and hill_on"
REPAIR = "return river_on or hill_on"


def test_publication_and_canonical_commands():
    learn = (WEB / "lib/learn.ts").read_text()
    assert list(published_sessions()) == PUBLISHED
    assert re.findall(r'^\s+id: "(S\d\d)"', learn, re.M) == PUBLISHED
    assert not (WEB / "app/students/slides/s13").exists()
    slides = SLIDES.read_text()
    assert '<JourneyContext session={session.id} />' in slides
    assert '<PythonJourney session={session.id} mode="compact" />' in slides
    assert "/students/learn/s12/" in slides
    card = (STUDENT / "task-card.md").read_text()
    validate = re.search(r"explore-package validate [^\n]+", card).group()
    launch = card.split("explore-package trail ", 1)[1].split("```", 1)[0]
    launch = " ".join(launch.replace("\\", "").split())
    assert f'const validationCommand = "{validate}";' in slides
    assert f'const trailCommand = `explore-package trail {launch}`;' in slides
    assert canonical_command("S12").mission_id == "open-with-either-switch"
    assert canonical_command("S12").player == "nova-character:nova"


def test_prediction_mismatch_and_operator_only_repair():
    slides = SLIDES.read_text()
    headings = [
        "Predict before running", "Compare your predictions with S11",
        "The starter carries over AND", "Run and select one mismatch",
        "Replace only the operator", "Check the repaired OR truth table",
    ]
    positions = [slides.index(f'heading: "{heading}"') for heading in headings]
    assert positions == sorted(positions)
    assert STARTER in slides and REPAIR in slides
    starter = (STUDENT / "starter.py").read_text()
    assert starter.count(STARTER) == 1
    observed = subprocess.check_output([sys.executable, str(STUDENT / "starter.py")], text=True)
    repaired = subprocess.check_output(
        [sys.executable, "-c", starter.replace(STARTER, REPAIR)], text=True,
    )
    learn = (WEB / "lib/learn.ts").read_text().split('id: "S12",', 1)[1]
    assert f'broken: "{STARTER}"' in learn and f'fixed: "{REPAIR}"' in learn
    code = re.search(r"code: `([^`]*)`", learn).group(1)
    output = subprocess.check_output([sys.executable, "-c", code], text=True)
    assert output.splitlines() == ["False", "True", "True", "True"]
    assert "output: `" + output.strip() + "`" in learn
    for (river, hill), before, after in zip(
        product((False, True), repeat=2), observed.splitlines(), repaired.splitlines(),
        strict=True,
    ):
        both = river and hill
        either = river or hill
        assert before == f"{river} {hill} {both}"
        assert after == f"{river} {hill} {either}"
        comparison = "same" if both == either else "different"
        row = f"{river!s:<5}  {hill!s:<5}  {both!s:<5}    {either!s:<5}   {comparison}"
        assert row in slides


def test_runtime_evidence_checks_three_cases_before_the_hero():
    row = SESSIONS_BY_ID["S12"]
    hero, both_off, river_only, hill_only = row.moments
    for moment, state in zip(
        (both_off, river_only, hill_only), ((), (S12_RIVER,), (S12_HILL,)), strict=True,
    ):
        assert moment.expect.toggle_on == state
        assert not moment.expect.complete
        assert "Responses 1 / 3" in moment.expect.texts
    assert hero.expect.complete
    assert hero.expect.toggle_on == (S12_HILL,)
    assert "Responses 3 / 3" in hero.expect.texts
    assert "Mission state: Complete" in hero.expect.texts
    slides = SLIDES.read_text()
    assert "all three required states (both-off, river-only, and hill-only)" in slides
    assert "Both-on is optional comparison evidence" in slides
    assert "never imports or runs student Python" in slides
    assert "no state carries over from S11" in slides


def test_both_journeys_advance_and_historical_views_stay_frozen():
    historical = PUBLISHED[5:-1]
    prior_python = probe(published=PUBLISHED[:-1], sessions=historical)
    python = probe(sessions=[*historical, "S12", "S13"])
    assert python["current"] == source_steps()["S12"]
    assert_steps(python["full"], PUBLISHED)
    assert_steps(python["compact"]["S12"], PUBLISHED[-5:], cumulative_count=12)
    assert python["compact"]["S13"] == ""
    for sid in historical:
        assert python["compact"][sid] == prior_python["compact"][sid]

    previous = json.loads((WEB / "journey/journey.json").read_text())
    for key in ("stops", "landmarks", "paths"):
        previous[key].pop()
    old_map = map_probe(journey=previous, published=PUBLISHED[:-1], through=historical)
    new_map = map_probe(through=[*historical, "S12"], contexts=["S12", "S13"])
    assert old_map["errors"] == new_map["errors"] == []
    for sid in historical:
        assert old_map["states"][sid] == new_map["states"][sid]
    current = new_map["states"]["S12"]
    assert new_map["current"] == "S12"
    assert (current["currentStop"]["session"]["number"], current["totalSessions"]) == (12, 30)
    assert new_map["contexts"]["S12"]["location"] == LOCATION
    assert new_map["contexts"]["S13"] is None
    assert current["nextSession"]["id"] == "S13"


def test_s12_release_preserves_course_kit_and_runtime():
    kit = WEB / "public/downloads/explore-studio-course.zip"
    assert sha256(kit.read_bytes()).hexdigest() == (
        "f7631daa6af7038a7d8c587b34ed739020ab4cf342716cb16941b5a834e26fff"
    )
    assert runtime_pin() == "a01c8a6f6ac88057f764215963f34e4b7c107cde"
    assert runtime_digest() == "8af01d0aabe3d9b9fb7e55c9aae4bf2dc02f50e183695fdf55a7271518b2666e"


@pytest.mark.skipif(not os.environ.get("JOURNEY_SITE_OUT"), reason="needs fresh website export")
def test_exported_site_exposes_s12_and_only_the_public_s13_handoff():
    out = ROOT / os.environ["JOURNEY_SITE_OUT"]
    index = (out / "students/slides/index.html").read_text()
    for sid, title, place in [
        ("s11", "Require Both Keys", "Twin Star Vault · Moonlit Ridge"),
        ("s12", "Allow Either Key", LOCATION),
    ]:
        row = next(row for row in index.split("</li>") if f'href="/students/slides/{sid}/"' in row)
        assert title in visible(row) and place in visible(row)
        assert "Python notes" in visible(row)
        assert f'href="/students/learn/{sid}/"' in row
    next_row = next(row for row in index.split("</li>") if "Turn the Rule Around" in row)
    assert "Turn the Rule Around — coming soon" in visible(next_row)
    assert "href=" not in next_row
    for kind in ("slides", "learn"):
        s12 = (out / f"students/{kind}/s12/index.html").read_text()
        assert LOCATION in visible(s12)
        assert_steps(s12, PUBLISHED[-5:], cumulative_count=12)
        assert not (out / f"students/{kind}/s13").exists()
    assert not (out / "journey/s13").exists()
    step = source_steps()["S13"]
    forbidden = (
        step["topic"], step["capability"], "invert-a-switch-condition",
        "moonflower-garden", "Moonflower Garden", "night-gardener",
        "/journey/s13", "/students/slides/s13", "/students/learn/s13",
        "stop-s13", 'data-python-step="S13"', '"inversion"',
    )
    for path in out.rglob("*"):
        if path.suffix not in (".html", ".txt", ".js", ".json", ".rsc", ".xml"):
            continue
        payload = unescape(path.read_text()).replace(r'\"', '"')
        for term in forbidden:
            assert term not in payload, (path, term)
