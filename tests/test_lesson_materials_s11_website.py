"""S11 canonical AND lesson and frozen Journey context."""
from __future__ import annotations

import os
import re
import subprocess
import sys
from pathlib import Path

import pytest

from scripts.journey_snapshots import SESSIONS_BY_ID, canonical_command, published_sessions
from tests.test_journey_map import probe as map_probe
from tests.test_python_journey import probe, source_steps, visible

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "course4teen-website"
PUBLISHED = [f"S{i:02}" for i in range(1, 12)]


def test_s11_uses_the_shared_publication_boundary():
    assert list(published_sessions())[:11] == PUBLISHED
    assert re.findall(r'^\s+id: "(S\d\d)"', (WEB / "lib/learn.ts").read_text(), re.M)[:11] == PUBLISHED
    index = (WEB / "app/students/slides/page.tsx").read_text()
    assert 'session.id === "S11"' not in index
    assert "hasLiveSlides" not in index
    assert "{isPublished ? (" in index
    slides = (WEB / "app/students/slides/s11/page.tsx").read_text()
    for term in (
        '<JourneyContext session={session.id} />',
        '<PythonJourney session={session.id} mode="compact" />',
        '/students/learn/s11/', 'Twin Star Vault', 'Vault Keeper',
        'return first_on', 'return first_on and second_on',
        'Displaying both branches completes M10',
    ):
        assert term in slides
    assert slides.index('heading: "Predict before running"') < slides.index('heading: "Repair with AND"')
    command = canonical_command("S11")
    assert command.mission_id == "require-all-switches-on"
    assert command.player == "nova-character:nova"
    card = (ROOT / "lessons/sessions/s11/student/task-card.md").read_text()
    parts = card.split("explore-package trail ", 1)[1].split("```", 1)[0]
    one_line = " ".join(line.strip().removesuffix("\\").strip() for line in parts.splitlines())
    assert "explore-package trail " + " ".join(one_line.split()) in slides


def test_and_truth_table_and_first_only_bug_are_executable():
    learn = (WEB / "lib/learn.ts").read_text().split('id: "S11",', 1)[1].split('id: "S12",', 1)[0]
    code = re.search(r"code: `([^`]*)`", learn).group(1)
    result = subprocess.run([sys.executable, "-c", code], text=True, capture_output=True, check=True)
    assert result.stdout == "False\nFalse\nFalse\nTrue\n"
    namespace = {}
    exec(code.split("print(", 1)[0], namespace)
    both_keys = namespace["both_keys"]
    for a, b, expected in [(False, False, False), (False, True, False), (True, False, False), (True, True, True)]:
        assert both_keys(a, b) is expected
    broken = subprocess.run([sys.executable, "-c", code.replace('return first_on and second_on', 'return first_on')], text=True, capture_output=True, check=True)
    assert broken.stdout == "False\nFalse\nTrue\nTrue\n"
    for term in ('both response branches', 'never imports or executes student Python', 'Every launch starts fresh', 'return first_on', 'truth table'):
        assert term in learn


def test_s11_keeps_its_published_journey_context():
    before = probe(published=PUBLISHED, sessions=["S11"])
    after = probe(sessions=["S11"])
    assert before["current"] == source_steps()["S11"]
    assert before["compact"]["S11"] == after["compact"]["S11"]
    assert "11 / 30" in visible(after["compact"]["S11"])
    journey = map_probe(through=["S11"], contexts=["S11"])
    assert journey["errors"] == []
    state = journey["states"]["S11"]
    assert (state["currentStop"]["session"]["number"], state["totalSessions"]) == (11, 30)
    assert journey["contexts"]["S11"]["location"] == "Twin Star Vault · Moonlit Ridge"
    assert state["nextSession"]["id"] == "S12"


def test_s11_has_real_hero_and_fallback_snapshot_evidence():
    row = SESSIONS_BY_ID['S11']
    assert row.mission_id == 'require-all-switches-on'
    assert row.hero.name == 'S11_VAULT_OPEN'
    assert row.hero.expect.complete
    assert row.hero.expect.toggle_on == ('twin-star-vault:sun-key', 'twin-star-vault:moon-key')
    assert 'Responses 2 / 2' in row.hero.expect.texts
    locked = row.moments[1]
    assert not locked.expect.complete and locked.expect.toggle_on == ()
    assert 'Responses 1 / 2' in locked.expect.texts
    for slug in ('hero', 'vault-locked'):
        for suffix in ('', '-480'):
            assert (WEB / f'public/journey/s11/{slug}{suffix}.webp').is_file()


@pytest.mark.skipif(not os.environ.get('JOURNEY_SITE_OUT'), reason='needs fresh website export')
def test_exported_s11_keeps_its_location_and_progress():
    out = ROOT / os.environ['JOURNEY_SITE_OUT']
    index = (out / 'students/slides/index.html').read_text()
    for sid, title, place in [('s10', 'Check the Boundary', 'Weather Reader'), ('s11', 'Require Both Keys', 'Twin Star Vault')]:
        row = next(row for row in index.split('</li>') if f'href="/students/slides/{sid}/"' in row)
        assert title in visible(row)
        assert f'{place} · Moonlit Ridge' in visible(row)
        assert f'href="/students/learn/{sid}/"' in row and 'Python notes' in visible(row)
    for kind in ('slides', 'learn'):
        s11 = (out / f'students/{kind}/s11/index.html').read_text()
        assert 'Twin Star Vault · Moonlit Ridge' in visible(s11)
        assert '11 / 30' in visible(s11)
        assert 'Boolean AND' in visible(s11)
