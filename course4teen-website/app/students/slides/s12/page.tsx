import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import SiteHeader from "../../../components/SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import JourneyContext from "../../../components/JourneyContext";
import PythonJourney from "../../../components/PythonJourney";
import { classSessions, formatSessionDate } from "../../../../lib/calendar";

const session = classSessions.find((item) => item.id === "S12")!;

const nextSession = classSessions.find((item) => item.number === session.number + 1)!;

export const metadata: Metadata = {
  title: `${session.id} Slides · ${session.title} | Course4Teen`,
  description: "Predict all four Boolean cases, repair a copied AND rule with or, and guide a rescue craft.",
  alternates: { canonical: "/students/slides/s12/" },
};

const validationCommand = "explore-package validate lessons/sessions/s12/student/explorer-package";
const trailCommand = `explore-package trail examples/explorer-packages/nova-character lessons/sessions/s12/student/explorer-package --player "nova-character:nova" --mission-id "open-with-either-switch" --name "S12 Allow Either Key"`;

const starterCommand = "python lessons/sessions/s12/student/starter.py";

const slides: { heading: string; body: ReactNode }[] = [
  {
    heading: "S12 · Allow Either Key",
    body: <p className="slide-lede">At Storm Rescue Signals, either beacon can guide the rescue craft to a safe route.</p>,
  },
  {
    heading: "Find the rescue signals",
    body: <p>The River Signal and Hill Signal switch on independently. The Rescue Pilot checks which beacons are lit. This fresh package starts with both off, and no state carries over from S11.</p>,
  },
  {
    heading: "Today in Python · Boolean OR",
    body: <p>The function <code>either_signal(river_on, hill_on)</code> takes two Boolean parameters. Each tells you whether one signal is on. The rule should accept either active signal.</p>,
  },
  {
    heading: "Review S11 AND",
    body: <p>Twin Star Vault needed both keys. In the order both off, hill only, river only, both on, the AND outputs were <code>False, False, False, True</code>.</p>,
  },
  {
    heading: "Predict before running",
    body: <><p>Write your OR prediction for all four pairs. Read the river state first and the hill state second.</p><pre tabIndex={0} className="slide-code"><code>{`False, False → ______
False, True  → ______
True, False  → ______
True, True   → ______`}</code></pre></>,
  },
  {
    heading: "Compare your predictions with S11",
    body: <p>Copy S11’s AND result next to each prediction. Mark all four rows <em>same</em> or <em>different</em> before you run the starter.</p>,
  },
  {
    heading: "The starter carries over AND",
    body: <><pre tabIndex={0} className="slide-code"><code>{`def either_signal(river_on, hill_on):
    return river_on and hill_on`}</code></pre><p>The copied operator still requires both signals.</p></>,
  },
  {
    heading: "Run and select one mismatch",
    body: <><pre tabIndex={0} className="slide-code"><code>{starterCommand}</code></pre><p>Pick one row with exactly one signal on. Write its predicted OR result and the starter’s observed result before changing the code.</p></>,
  },
  {
    heading: "Replace only the operator",
    body: <><p>Replace <code>and</code> with <code>or</code>, then rerun the same command to check all four pairs.</p><pre tabIndex={0} className="slide-code"><code>{`def either_signal(river_on, hill_on):
    return river_on or hill_on`}</code></pre></>,
  },
  {
    heading: "Check the repaired OR truth table",
    body: <pre tabIndex={0} className="slide-code slide-output"><code>{`False, False → False
False, True  → True
True, False  → True
True, True   → True`}</code></pre>,
  },
  {
    heading: "Why both-off is the only False row",
    body: <p>One True input is enough. Both-on still passes because at least one input is True. When both inputs are False, neither signal can guide the pilot.</p>,
  },
  {
    heading: "Compare AND and OR row by row",
    body: <pre tabIndex={0} className="slide-code"><code>{`River  Hill   S11 AND  S12 OR  Comparison
False  False  False    False   same
False  True   False    True    different
True   False  False    True    different
True   True   True     True    same`}</code></pre>,
  },
  {
    heading: "Python → YAML → Trail",
    body: <ul className="slide-checks"><li>Local Python models and checks the Boolean rule.</li><li>Validated YAML declares the signal IDs and the pilot’s responses.</li><li>Trail uses that YAML and tracks the live switch states. It never imports or runs student Python.</li></ul>,
  },
  {
    heading: "Validate the S12 package",
    body: <pre tabIndex={0} className="slide-code"><code>{validationCommand}</code></pre>,
  },
  {
    heading: "Launch the Storm Rescue Signals Trail",
    body: <><pre tabIndex={0} className="slide-code"><code>{trailCommand}</code></pre><p>Run both package commands from the Course Kit folder. In the Trail window, move with WASD or the arrow keys and press E when prompted.</p></>,
  },
  {
    heading: "Show both-off",
    body: <><p>Leave both signals off and speak to the Rescue Pilot. Record the no-signal response while the craft keeps searching.</p><Image src="/journey/s12/both-off.webp" alt="Both signals are off. The Rescue Pilot says the rescue craft keeps searching." width={960} height={640} className="h-auto max-w-full rounded-xl" /></>,
  },
  {
    heading: "Show river-only",
    body: <><p>Turn on the River Signal and leave the Hill Signal off. Speak to the pilot again and record the safe-route response.</p><Image src="/journey/s12/river-only.webp" alt="Only the River Signal is lit. The Rescue Pilot confirms a safe route." width={960} height={640} className="h-auto max-w-full rounded-xl" /></>,
  },
  {
    heading: "Show hill-only",
    body: <><p>Turn off the River Signal, turn on the Hill Signal, and speak to the pilot. Verify the same safe-route response with the opposite signal active.</p><Image src="/journey/s12/hill-only.webp" alt="Only the Hill Signal is lit. The Rescue Pilot confirms a safe route." width={960} height={640} className="h-auto max-w-full rounded-xl" /></>,
  },
  {
    heading: "Compare both-on if time permits",
    body: <p>Turn both signals on and speak to the pilot. The safe-route response stays the same. Both-on is optional comparison evidence.</p>,
  },
  {
    heading: "Complete M11 and review your evidence",
    body: <><p>M11 · Either Switch Opens It completes after you hear the pilot in all three required states (both-off, river-only, and hill-only).</p><ul className="slide-checks"><li>Which mismatch did the copied AND rule produce?</li><li>Why does the operator repair change both one-signal rows?</li><li>Which evidence came from local Python, and which came from Trail?</li></ul><p><Link className="text-link" href="/students/journey/#python-journey">Review the Python Journey →</Link></p><p>Next · {nextSession.id} · {nextSession.title} · {formatSessionDate(nextSession.date)}</p></>,
  },
];

export default function S12SlidesPage() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <section className="section slides-hero">
        <p className="kicker">{session.id} &middot; {formatSessionDate(session.date)}</p>
        <h1>{session.title}</h1>
        <p className="calendar-lede">Predict all four Boolean cases, repair a copied AND rule with <code>or</code>, and guide a rescue craft.</p>
        <p className="calendar-lede"><Link className="text-link" href="/students/learn/s12/">Review the S12 Python notes</Link></p>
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
