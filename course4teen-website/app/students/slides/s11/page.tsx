import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import JourneyContext from "../../../components/JourneyContext";
import PythonJourney from "../../../components/PythonJourney";
import { classSessions, formatSessionDate } from "../../../../lib/calendar";

const session = classSessions.find((item) => item.id === "S11")!;

export const metadata: Metadata = {
  title: `${session.id} Slides · ${session.title} | Course4Teen`,
  description: "Predict all four Boolean cases, repair a two-key rule with and, and unlock the Twin Star Vault.",
  alternates: { canonical: "/students/slides/s11/" },
};

const validationCommand = "explore-package validate lessons/sessions/s11/student/explorer-package";
const trailCommand = `explore-package trail examples/explorer-packages/nova-character lessons/sessions/s11/student/explorer-package --player "nova-character:nova" --mission-id "require-all-switches-on" --name "S11 Require Both Keys"`;

const slides: { heading: string; body: ReactNode }[] = [
  {
    heading: "S11 · Require Both Keys",
    body: <p className="slide-lede">The expedition reaches the Twin Star Vault. This lock opens only when both celestial keys are on.</p>,
  },
  {
    heading: "Today in Python: Boolean AND",
    body: <p>Use two Boolean parameters and the <code>and</code> operator. Today is Python Journey step 11 / 30.</p>,
  },
  {
    heading: "Predict before running",
    body: <><p>Complete all four cases first. Do not run the starter yet.</p><pre tabIndex={0} className="slide-code"><code>{`False, False → ______
False, True  → ______
True, False  → ______
True, True   → ______`}</code></pre></>,
  },
  {
    heading: "The starter has a deliberate bug",
    body: <><pre tabIndex={0} className="slide-code"><code>{`def both_keys(first_on, second_on):
    return first_on`}</code></pre><p>This ignores the second key. Compare its output with your predictions.</p></>,
  },
  {
    heading: "Run all four cases",
    body: <><pre tabIndex={0} className="slide-code"><code>python lessons/sessions/s11/student/starter.py</code></pre><p>Find the first case where observed output disagrees with your truth-table prediction.</p></>,
  },
  {
    heading: "Repair with AND",
    body: <><pre tabIndex={0} className="slide-code"><code>{`def both_keys(first_on, second_on):
    return first_on and second_on`}</code></pre><p><code>and</code> is True only when both inputs are True.</p></>,
  },
  {
    heading: "Expected repaired output",
    body: <pre tabIndex={0} className="slide-code slide-output"><code>{`False
False
False
True`}</code></pre>,
  },
  {
    heading: "Why only one row is True",
    body: <p>If either key is False, the whole <code>and</code> expression is False. Only True AND True opens the vault.</p>,
  },
  {
    heading: "Python → package → Trail",
    body: <ul className="slide-checks"><li>Python models the two-input Boolean rule locally.</li><li>YAML stores two toggle IDs and two response messages.</li><li>Trail owns the actual key states and never imports student Python.</li></ul>,
  },
  {
    heading: "Validate the S11 package",
    body: <pre tabIndex={0} className="slide-code"><code>{validationCommand}</code></pre>,
  },
  {
    heading: "Launch the Twin Star Vault Trail",
    body: <><pre tabIndex={0} className="slide-code"><code>{trailCommand}</code></pre><p>Run the one-line command from the Course Kit folder.</p></>,
  },
  {
    heading: "Show the fallback branch",
    body: <p>Speak to the Vault Keeper while one or both keys are off. Record the fallback response.</p>,
  },
  {
    heading: "Turn both keys on",
    body: <p>Use WASD/arrows and E. Turn on both celestial keys, then return to the keeper.</p>,
  },
  {
    heading: "Show the success branch",
    body: <p>With both keys on, the keeper shows the success response. Displaying both branches completes M10 · Unlock the Secret.</p>,
  },
  {
    heading: "Important limitation",
    body: <p>The fallback message is the same whether one key or both keys are off. Use your truth table—not random clicking—to reason about what is missing.</p>,
  },
  {
    heading: "Explain what you learned",
    body: <><ul className="slide-checks"><li>What are the two Boolean inputs?</li><li>Why did the first-only starter fail?</li><li>Why is True AND True the only success row?</li></ul><p><Link className="text-link" href="/students/journey/#python-journey">Review the Python Journey →</Link></p></>,
  },
];

export default function S11SlidesPage() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <section className="section slides-hero">
        <p className="kicker">{session.id} &middot; {formatSessionDate(session.date)}</p>
        <h1>{session.title}</h1>
        <p className="calendar-lede">Predict all four Boolean cases, repair a two-key rule with <code>and</code>, and unlock the Twin Star Vault.</p>
        <p className="calendar-lede"><Link className="text-link" href="/students/learn/s11/">Review the S11 Python notes</Link></p>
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
