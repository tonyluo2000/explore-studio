"""S10 teaching and historical views stay frozen after S11 publication."""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

from scripts.journey_snapshots import SESSIONS_BY_ID, canonical_command, published_sessions
from tests.test_python_journey import probe, source_steps, visible

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "course4teen-website"
SLIDES = WEB / "app/students/slides/s10/page.tsx"
LEARN = WEB / "lib/learn.ts"
CALENDAR = WEB / "lib/calendar.ts"
TASK_CARD = ROOT / "lessons/sessions/s10/student/task-card.md"


def _canonical_card_line() -> str:
    card = TASK_CARD.read_text()
    block = card.split("explore-package trail ", 1)[1].split("```", 1)[0]
    rest = " ".join(line.strip().removesuffix("\\").strip() for line in block.splitlines())
    return "explore-package trail " + " ".join(rest.split())


def test_s10_remains_published_after_s11():
    assert published_sessions() == tuple(f"S{i:02}" for i in range(1, 12))
    published = re.search(
        r"export const sessionsWithSlides[^=]*= \[([^\]]*)\]", CALENDAR.read_text()
    ).group(1)
    assert re.findall(r'"(S\d\d)"', published) == [
        f"S{i:02}" for i in range(1, 12)
    ]
    assert SLIDES.is_file()
    assert 'id: "S10"' in LEARN.read_text()
    assert (WEB / "app/students/slides/s11").exists()
    assert 'id: "S11"' in LEARN.read_text()


def test_title_date_and_trail_command_come_from_canonical_sources():
    slides = SLIDES.read_text()
    assert 'classSessions.find((item) => item.id === "S10")' in slides
    assert "formatSessionDate(session.date)" in slides
    assert _canonical_card_line() in " ".join(slides.split())
    command = canonical_command("S10")
    assert command is not None
    assert command.mission_id == "compare-a-counter-to-its-goal"
    assert command.player == "nova-character:nova"


def test_prediction_precedes_reveal_and_boundary_explanation_is_truthful():
    slides = SLIDES.read_text()
    prediction = slides.index("Prediction gate: three nearby values")
    reveal = slides.index("Reveal the inclusive comparison")
    assert prediction < reveal
    for term in (
        "at_goal(count, goal)",
        "return count >= goal",
        "False\nTrue\nTrue",
        "assert at_goal(goal - 1, goal) is False",
        "assert at_goal(goal, goal) is True",
        "assert at_goal(goal + 1, goal) is True",
        "return count &gt; goal",
        "exact-goal assertion fails",
        "Talking to the NPC does not increment the counter",
        "S09&apos;s count does not persist",
        "same-package counter&apos;s authored goal",
    ):
        assert term.lower() in slides.lower(), term
    assert '<JourneyContext session={session.id} />' in slides
    assert '<PythonJourney session={session.id} mode="compact" />' in slides


def test_false_true_true_and_deliberate_bug_are_executable():
    learn = LEARN.read_text().split('id: "S10",', 1)[1]
    code = re.search(r"code: `([^`]*)`", learn).group(1)
    correct = subprocess.run([sys.executable, "-c", code], capture_output=True, text=True)
    assert correct.returncode == 0
    assert correct.stdout == "False\nTrue\nTrue\n"
    broken = subprocess.run(
        [sys.executable, "-c", code.replace("count >= goal", "count > goal")],
        capture_output=True,
        text=True,
    )
    assert broken.returncode != 0
    assert "AssertionError" in broken.stderr
    assert broken.stdout == "False\nFalse\nTrue\n"


def test_python_journey_current_progress_and_bounded_history():
    result = probe(sessions=["S08", "S09", "S10", "S11"])
    assert result["current"] == source_steps()["S11"]
    html = result["compact"]["S10"]
    assert re.findall(r'data-python-step="([^"]+)"', html) == ["S06", "S07", "S08", "S09", "S10"]
    assert "+ 5 earlier Python steps" in visible(html)
    assert "10 / 30" in visible(html)
    assert result["compact"]["S11"]
    assert "Boolean AND" not in html


def test_s10_explorer_journey_and_real_snapshot_remain_published():
    row = SESSIONS_BY_ID["S10"]
    assert row.mission_id == "compare-a-counter-to-its-goal"
    assert [moment.name for moment in row.moments] == [
        "S10_READER_READY",
        "S10_READER_BELOW",
        "S10_EXACT_GOAL",
    ]
    for name in ("hero", "reader-below", "exact-goal"):
        assert (WEB / f"public/journey/s10/{name}.webp").is_file()
        assert (WEB / f"public/journey/s10/{name}-480.webp").is_file()
    journey = (WEB / "journey/journey.json").read_text()
    assert '"session": "S10"' in journey
    assert '"id": "weather-reader"' in journey
    assert '"snapshot": "S10_READER_READY"' in journey
    assert '"session": "S11"' in journey
    assert '"snapshot": "S11_VAULT_OPEN"' in journey


def test_s11_detail_is_absent_from_s10_public_material():
    public = (
        SLIDES.read_text()
        + LEARN.read_text().split('id: "S10",', 1)[1].split('id: "S11",', 1)[0]
    )
    for forbidden in ("Boolean AND", "truth table", "two Boolean parameters"):
        assert forbidden not in public
    assert "S11 · Require Both Keys · Sat, Dec 12, 2026" in SLIDES.read_text()
