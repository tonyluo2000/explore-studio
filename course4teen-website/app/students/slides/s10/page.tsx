import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import JourneyContext from "../../../components/JourneyContext";
import PythonJourney from "../../../components/PythonJourney";
import { classSessions, formatSessionDate } from "../../../../lib/calendar";

const session = classSessions.find((item) => item.id === "S10")!;
export const metadata: Metadata = {
  title: `${session.id} Slides · ${session.title} | Course4Teen`,
  description: "Predict, implement, and test the exact boundary where an engine has enough power.",
  alternates: { canonical: "/students/slides/s10/" },
};

const validationCommand = "explore-package validate lessons/sessions/s10/student/explorer-package";
const trailCommand = `explore-package trail examples/explorer-packages/nova-character lessons/sessions/s10/student/explorer-package --player "nova-character:nova" --mission-id "compare-a-counter-to-its-goal" --name "S10 Check the Boundary"`;

const slides: { heading: string; body: ReactNode }[] = [
  { heading: "S10 · Check the Boundary", body: <p className="slide-lede">The observatory needs one honest rule: is the Storm Engine&apos;s power below its goal, or is it enough to launch?</p> },
  { heading: "Two journeys, one mission", body: <><p>Explorer Journey: the Weather Reader checks the engine from S09&apos;s story. Python Journey: write and test the comparison. Today is step 10 / 30.</p><p>This is a fresh package and Trail run. The story continues; S09&apos;s count does not persist.</p></> },
  { heading: "Today in Python: comparisons and assertions", body: <p>Define <code>at_goal(count, goal)</code>, return a Boolean comparison, reason about boundary cases, and keep three assertions as executable evidence.</p> },
  { heading: "Review function + return", body: <><pre className="slide-code"><code>{`def at_goal(count, goal):
    return False`}</code></pre><p>A function receives <code>count</code> and <code>goal</code>. <code>return</code> sends one value back. The starter&apos;s placeholder is runnable but intentionally wrong.</p></> },
  { heading: "Prediction gate: three nearby values", body: <><p>Before seeing the operator or running code, write True or False and explain why:</p><pre className="slide-code"><code>{`goal - 1 → ______ because __________________
goal     → ______ because __________________
goal + 1 → ______ because __________________`}</code></pre><p>Show all three predictions before continuing.</p></> },
  { heading: "Reveal the inclusive comparison", body: <><pre className="slide-code"><code>count &gt;= goal</code></pre><p>Read it as “count is greater than or equal to goal.” The equality bar matters: the exact goal counts as enough.</p></> },
  { heading: "Write at_goal(count, goal)", body: <><pre className="slide-code"><code>{`def at_goal(count, goal):
    return count >= goal`}</code></pre><p>Keep it to one readable return line. The comparison itself evaluates to either True or False.</p></> },
  { heading: "Run and compare with your prediction", body: <><pre className="slide-code"><code>python lessons/sessions/s10/student/starter.py</code></pre><pre className="slide-code slide-output"><code>{`False
True
True`}</code></pre><p>For goal 3, the calls test counts 2, 3, and 4 in that order.</p></> },
  { heading: "Why exact goal counts", body: <><pre className="slide-code"><code>{`2 >= 3  → False
3 >= 3  → True
4 >= 3  → True`}</code></pre><p>Count 2 is one short. Count 3 is exactly enough. Count 4 is above the same boundary—there is no second or hidden threshold.</p></> },
  { heading: "Keep three assertions", body: <><pre className="slide-code"><code>{`assert at_goal(goal - 1, goal) is False
assert at_goal(goal, goal) is True
assert at_goal(goal + 1, goal) is True`}</code></pre><p>A passing assertion is silent. Together, the checks preserve evidence below, at, and above the boundary.</p></> },
  { heading: "Deliberate bug: change >= to >", body: <><pre className="slide-code"><code>return count &gt; goal</code></pre><p>Predict which assertion will fail, then run. Keep the three assertions unchanged so they can expose the bug.</p></> },
  { heading: "The exact-goal assertion fails", body: <><p>With <code>&gt;</code>, count 3 is not greater than goal 3, so <code>at_goal(3, 3)</code> returns False. The assertion expecting True raises <code>AssertionError</code>.</p><p>The goal−1 and goal+1 results still match. That is why testing the boundary itself is essential.</p></> },
  { heading: "Restore the intended rule", body: <><pre className="slide-code"><code>return count &gt;= goal</code></pre><p>Rerun until all three prints match your predictions and all three assertions pass silently. Explain what the equality bar repaired.</p></> },
  { heading: "Python → YAML → Trail", body: <ul className="slide-checks"><li>Python locally models and tests the boundary rule.</li><li>YAML declares the counter goal, links the Weather Reader to that counter, and stores two response messages.</li><li>Trail starts fresh, owns the interaction count, and evaluates the same-package counter&apos;s authored goal. It never imports student Python.</li></ul> },
  { heading: "Validate and launch", body: <><pre className="slide-code"><code>{validationCommand}</code></pre><pre className="slide-code"><code>{trailCommand}</code></pre><p>Use these exact one-line commands from the Course Kit folder. Fix validation errors before launching M13.</p></> },
  { heading: "Weather Reader: below goal", body: <><p>Speak to the Weather Reader before charging the engine. It displays the YAML <code>when_below_goal</code> response.</p><p>Talking to the NPC does not increment the counter. Record the below-goal response before adding sparks.</p></> },
  { heading: "Charge to the exact goal", body: <><p>At the Storm Engine, press E once per spark until the visible counter reaches 3 / 3. This S10 counter began at zero; it did not remember S09.</p><Image src="/journey/s10/exact-goal.webp" alt="Nova beside the S10 Storm Engine at the exact authored goal of Count 3 / 3." width={960} height={640} className="h-auto max-w-full rounded-xl" /></> },
  { heading: "Weather Reader: at or above", body: <><p>Return to the Weather Reader and speak again. It evaluates the same engine&apos;s count and displays <code>when_at_or_above_goal</code>.</p><p>No extra threshold exists. Exact equality is enough because the mission rule is inclusive.</p></> },
  { heading: "Responses 2 / 2 completes M13", body: <><Image src="/journey/s10/hero.webp" alt="Nova near the fully charged Storm Engine and Weather Reader after both threshold responses, with Responses 2 / 2 and M13 complete." width={960} height={640} className="h-auto max-w-full rounded-xl" /><p>The HERO is real runtime evidence: both branches were displayed, the engine is at its exact goal, and M13 is complete.</p></> },
  { heading: "Explain your self-review", body: <><ul className="slide-checks"><li>Creative choice: “I chose ___ because ___.”</li><li>Python change: “I changed ___, which made ___.”</li><li>Test run: “I tested ___ and observed ___.”</li></ul><p>Explain the prediction, the <code>&gt;</code> failure, the restored <code>&gt;=</code>, and which state belongs to Python, YAML, and Trail.</p><p><Link className="text-link" href="/students/learn/s10/">Review the Python notes →</Link></p><p>Next: S11 · Require Both Keys · Sat, Dec 12, 2026.</p></> },
];

export default function S10SlidesPage() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <section className="section slides-hero">
        <p className="kicker">{session.id} &middot; {formatSessionDate(session.date)}</p>
        <h1>{session.title}</h1>
        <p className="calendar-lede">Predict the boundary first, prove that exact equality counts, and verify the same threshold in a fresh Trail run.</p>
        <div className="journey-companions">
          <JourneyContext session={session.id} />
          <PythonJourney session={session.id} mode="compact" />
        </div>
      </section>
      <section className="section slide-deck">
        {slides.map(({ heading, body }, index) => (
          <article className={index === 0 ? "slide-card slide-hero-card" : "slide-card"} key={heading}>
            <p className="kicker">{session.id} · {index + 1} / {slides.length}</p>
            <h2>{heading}</h2>
            <div className="slide-body">{body}</div>
          </article>
        ))}
      </section>
    </main>
    <SiteFooter />
  </>;
}
