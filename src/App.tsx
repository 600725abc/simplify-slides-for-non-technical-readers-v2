import { useEffect, useState, useCallback } from "react";
import { cn } from "./utils/cn";

/* ---------- Shared slide chrome ---------- */

type SlideProps = {
  index: number;
  total: number;
};

function SlideChrome({ index, total, children }: SlideProps & { children: React.ReactNode }) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/40">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-gradient-to-br from-indigo-200/60 to-violet-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-sky-200/50 to-emerald-200/30 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between px-10 pt-6 text-sm text-slate-500">
        <div className="flex items-center gap-2 font-medium text-slate-700">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 text-[11px] font-bold text-white shadow-sm shadow-indigo-200">
            AI
          </span>
          Teaching Material · Agent Loops
        </div>
        <div className="tabular-nums">
          <span className="font-semibold text-slate-900">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-1 text-slate-300">/</span>
          <span>{String(total).padStart(2, "0")}</span>
        </div>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center px-10 py-8">
        <div className="w-full max-w-6xl">{children}</div>
      </div>

      <div className="relative z-10 h-1.5 w-full bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 transition-all duration-500 ease-out"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

/* ---------- Small reusable bits ---------- */

function SectionLabel({ n, title, color = "indigo" }: { n: string; title: string; color?: string }) {
  const colorMap: Record<string, string> = {
    indigo: "text-indigo-600",
    violet: "text-violet-600",
    fuchsia: "text-fuchsia-600",
    emerald: "text-emerald-600",
    amber: "text-amber-600",
    rose: "text-rose-600",
  };
  return (
    <p className={cn("text-sm font-semibold uppercase tracking-widest", colorMap[color])}>
      {n} · {title}
    </p>
  );
}

function Pill({ children, tone = "slate" }: { children: React.ReactNode; tone?: string }) {
  const tones: Record<string, string> = {
    slate: "border-slate-200 bg-slate-50 text-slate-700",
    indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
    violet: "border-violet-200 bg-violet-50 text-violet-700",
    fuchsia: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    rose: "border-rose-200 bg-rose-50 text-rose-700",
    sky: "border-sky-200 bg-sky-50 text-sky-800",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", tones[tone])}>
      {children}
    </span>
  );
}

/* ---------- Individual slides ---------- */

function SlideTitle() {
  return (
    <div className="flex flex-col items-start gap-8">
      <Pill tone="indigo">Teaching Material · For non-technical classrooms</Pill>
      <h1 className="text-6xl font-bold leading-[1.05] tracking-tight text-slate-900">
        Understanding <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">Agent Loops</span>
      </h1>
      <p className="max-w-3xl text-xl leading-relaxed text-slate-600">
        How AI systems that <em className="not-italic font-semibold text-slate-800">"do things for you"</em> actually work —
        explained with everyday examples, no coding required.
      </p>

      <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">What you'll learn</p>
          <p className="mt-2 text-base font-semibold text-slate-900">What an agent loop is, in plain language</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">What you'll see</p>
          <p className="mt-2 text-base font-semibold text-slate-900">Step-by-step examples from daily life</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">What you'll be able to do</p>
          <p className="mt-2 text-base font-semibold text-slate-900">Use AI agents more effectively tomorrow</p>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-3 text-sm text-slate-500">
        <kbd className="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-700 shadow-sm">→</kbd>
        <span>or Space to begin</span>
      </div>
    </div>
  );
}

/* ---------- SLIDE 2: Why this matters today ---------- */

function SlideWhyNow() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <SectionLabel n="01" title="Context" />
        <h2 className="mt-2 text-5xl font-bold tracking-tight text-slate-900">
          Why everyone is talking about <span className="text-indigo-600">"agents"</span>.
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            2020s · The chatbot era
          </p>
          <h3 className="mt-3 text-3xl font-bold leading-snug text-slate-900">
            "Here is an answer."
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            You ask a question. The AI writes a reply. That's it. It can explain, summarize, brainstorm, and write — but it can't <em className="font-semibold text-slate-800 not-italic">act</em>.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-slate-600">
            <li className="flex gap-2"><span className="text-slate-400">✓</span> Writes essays, emails, code snippets</li>
            <li className="flex gap-2"><span className="text-slate-400">✓</span> Answers factual questions</li>
            <li className="flex gap-2"><span className="text-rose-400">✗</span> Can't open a web page on its own</li>
            <li className="flex gap-2"><span className="text-rose-400">✗</span> Can't fix its own mistakes</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-7 shadow-md">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-700">
            Today · The agent era
          </p>
          <h3 className="mt-3 text-3xl font-bold leading-snug text-slate-900">
            "I'll figure this out for you."
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            You describe a <em className="font-semibold not-italic text-slate-900">goal</em>. The agent plans the steps, uses tools, and keeps working until the task is done — or stops to ask for clarification.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-slate-700">
            <li className="flex gap-2"><span className="text-emerald-500">✓</span> Searches the web and reads pages</li>
            <li className="flex gap-2"><span className="text-emerald-500">✓</span> Runs calculations and small programs</li>
            <li className="flex gap-2"><span className="text-emerald-500">✓</span> Writes files and fills spreadsheets</li>
            <li className="flex gap-2"><span className="text-emerald-500">✓</span> Checks its own work and corrects itself</li>
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm leading-relaxed text-amber-900">
          <span className="font-semibold">Teaching point:</span> Agents aren't just "smarter chatbots." They're systems built around a <span className="font-semibold">loop</span> — observe, think, act, check — that repeats until the goal is reached. That loop is what this lesson is about.
        </p>
      </div>
    </div>
  );
}

/* ---------- SLIDE 3: The everyday analogy ---------- */

function SlideAnalogy() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <SectionLabel n="02" title="An everyday analogy" />
        <h2 className="mt-2 text-5xl font-bold tracking-tight text-slate-900">
          A teacher planning a <span className="text-indigo-600">field trip</span>.
        </h2>
        <p className="mt-3 text-lg text-slate-600">
          Let's follow a familiar human task. Notice how many small loops it involves.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 p-4 text-3xl text-white shadow-md">
            🚌
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">The goal</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">
              "Organize a half-day field trip to the science museum for 30 students next Friday."
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-3">
          {[
            {
              step: "1",
              icon: "👁️",
              title: "Observe",
              desc: "Check the school calendar, bus availability, and museum opening hours.",
              color: "from-sky-500 to-cyan-500",
            },
            {
              step: "2",
              icon: "🧠",
              title: "Think",
              desc: "Decide: book the 9am bus, confirm museum tickets, prepare permission slips.",
              color: "from-violet-500 to-indigo-500",
            },
            {
              step: "3",
              icon: "📞",
              title: "Act",
              desc: "Call the bus company. Email the museum. Print the permission forms.",
              color: "from-fuchsia-500 to-pink-500",
            },
            {
              step: "4",
              icon: "🔍",
              title: "Check",
              desc: "Museum is fully booked on Friday. Hmm — need a new plan.",
              color: "from-amber-500 to-orange-500",
            },
          ].map((s) => (
            <div key={s.title} className="relative rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-4">
              <div className="flex items-center justify-between">
                <span className={cn("inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-lg text-white shadow-sm", s.color)}>
                  {s.icon}
                </span>
                <span className="text-xs font-bold text-slate-400">Step {s.step}</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <span className="text-lg">↻</span>
          <p>
            <span className="font-semibold">And now it loops.</span> Because the museum was fully booked, the teacher goes back to step 1 — checks other dates, considers a different museum, and tries again. The loop repeats until the task succeeds or is abandoned.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- SLIDE 4: Definition ---------- */

function SlideDefinition() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <SectionLabel n="03" title="A working definition" />
        <h2 className="mt-2 text-5xl font-bold tracking-tight text-slate-900">
          So what <span className="text-indigo-600">is</span> an agent, exactly?
        </h2>
      </div>

      <div className="grid grid-cols-5 gap-6">
        <div className="col-span-3 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">Definition</p>
          <p className="mt-3 text-2xl font-medium leading-relaxed text-slate-800">
            An <span className="rounded-md bg-indigo-100 px-2 py-0.5 font-semibold text-indigo-700">agent</span> is a system that can — on its own —
            <span className="font-semibold text-slate-900"> understand a goal</span>,
            <span className="font-semibold text-slate-900"> take actions</span> to reach it, and
            <span className="font-semibold text-slate-900"> use the results</span> of those actions to keep going, in a repeating cycle.
          </p>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">A useful way to think about it</p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">Not an agent</p>
                <p className="mt-2 text-slate-800">A calculator. A search box. A chatbot that only writes text.</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Is an agent</p>
                <p className="mt-2 text-slate-800">A system that plans, uses tools, and tries again when things go wrong.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-2 space-y-3">
          {[
            { icon: "🎯", title: "Goal-driven", desc: "You describe what you want. The agent works out the steps." },
            { icon: "🧠", title: "Autonomous", desc: "It decides the next step without being told each time." },
            { icon: "🛠️", title: "Tool-using", desc: "It can search, calculate, write files, and more." },
            { icon: "🔁", title: "Looping", desc: "It repeats a cycle of steps until the task is done." },
            { icon: "🧭", title: "Self-correcting", desc: "It uses feedback to change course when needed." },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white/80 p-4">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 text-lg">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- SLIDE 5: The loop diagram ---------- */

function SlideTheLoop() {
  const steps = [
    {
      icon: "👁️",
      color: "from-sky-500 to-cyan-500",
      title: "Observe",
      desc: "The agent reads everything it currently knows: the original goal, its own previous thoughts, the results from tools it has used, and any messages from the user.",
      example: "Notices: museum is fully booked on Friday.",
    },
    {
      icon: "🧠",
      color: "from-violet-500 to-indigo-500",
      title: "Think",
      desc: "Using a large language model (LLM), the agent decides: given what I know, what is the single best next step to move toward the goal?",
      example: "Decides: try Thursday or try a different museum.",
    },
    {
      icon: "⚡",
      color: "from-fuchsia-500 to-pink-500",
      title: "Act",
      desc: "The agent calls a tool — searches the web, runs a calculation, reads a file, sends a message. This is the only step that actually changes something outside the agent.",
      example: "Searches: 'museum tickets Thursday 30 students'.",
    },
    {
      icon: "🔍",
      color: "from-amber-500 to-orange-500",
      title: "Reflect",
      desc: "The agent reads what the tool returned, compares it to the goal, and asks: is it done? If not, what should the next loop try differently?",
      example: "Thursday works. Proceed to book bus and confirm.",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <SectionLabel n="04" title="The four-step loop" />
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Every agent, at its core, runs these <span className="text-indigo-600">four steps</span> — again and again.
        </h2>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {steps.map((s, i) => (
          <div key={s.title} className="relative">
            <div className={cn("rounded-2xl bg-gradient-to-br p-[1.5px] shadow-md", s.color)}>
              <div className="rounded-[14px] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className={cn("inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-lg text-white shadow-sm", s.color)}>
                    {s.icon}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Step {i + 1}</span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                <div className="mt-3 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs italic leading-relaxed text-slate-600">
                  {s.example}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 px-6 py-4 text-sm text-slate-700">
        <span className="text-xl">↻</span>
        <p>
          <span className="font-semibold text-indigo-700">Then it loops back to step 1.</span> Each pass through these four steps is called one <span className="font-semibold">iteration</span>. A typical task might take 3 to 20 iterations to complete.
        </p>
      </div>
    </div>
  );
}

/* ---------- SLIDE 6: Inside one loop ---------- */

function SlideInside() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <SectionLabel n="05" title="Watching an agent think" />
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Let's follow a single task, <span className="text-indigo-600">loop by loop</span>.
        </h2>
        <p className="mt-2 text-base text-slate-600">
          Task: <span className="font-semibold text-slate-800">"Find me two good beginner yoga videos on YouTube, each under 15 minutes, with at least 100,000 views."</span>
        </p>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* left: loop trace */}
        <div className="col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <p className="text-sm font-semibold text-slate-700">The agent's trace — what it did, loop by loop</p>
          </div>

          <div className="space-y-2.5 text-sm">
            {[
              { color: "slate", content: <>👤 <b>You:</b> "Find two beginner yoga videos under 15 min with 100k+ views."</> },
              { color: "violet", content: <>🧠 <b>Thought (loop 1):</b> I should search YouTube for beginner yoga videos and then filter by duration and views.</> },
              { color: "fuchsia", content: <>⚡ <b>Action:</b> search — "beginner yoga 10 minutes youtube"</> },
              { color: "sky", content: <>🔎 <b>Result:</b> Found 8 videos. Some list duration, but not all have view counts.</> },
              { color: "violet", content: <>🧠 <b>Thought (loop 2):</b> I need more details. Let me open the top 4 results to check duration and views.</> },
              { color: "fuchsia", content: <>⚡ <b>Action:</b> open_pages — [video A, B, C, D]</> },
              { color: "sky", content: <>🔎 <b>Result:</b> Got duration and views. Video C is 22 min — too long. Video D only has 40k views.</> },
              { color: "violet", content: <>🧠 <b>Thought (loop 3):</b> I have two good candidates so far. Let me search once more with a different keyword to find a strong second option.</> },
              { color: "fuchsia", content: <>⚡ <b>Action:</b> search — "10 min morning yoga for beginners youtube"</> },
              { color: "sky", content: <>🔎 <b>Result:</b> Found videos E and F. Both are under 15 min with 500k+ views.</> },
              { color: "violet", content: <>🧠 <b>Thought (loop 4):</b> I now have more than two good options. Let me pick the two most viewed and summarize.</> },
              { color: "emerald", content: <>✅ <b>Answer:</b> "Here are two great videos: Video A (11 min, 1.2M views) and Video E (9 min, 800k views)..."</> },
            ].map((m, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-xl border px-3 py-2 leading-relaxed",
                  {
                    slate: "border-slate-200 bg-slate-50 text-slate-700",
                    violet: "border-violet-200 bg-violet-50 text-violet-900",
                    fuchsia: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-900",
                    sky: "border-sky-200 bg-sky-50 text-sky-900",
                    emerald: "border-emerald-200 bg-emerald-50 text-emerald-900",
                  }[m.color]
                )}
              >
                {m.content}
              </div>
            ))}
          </div>
        </div>

        {/* right: observations */}
        <div className="col-span-5 flex flex-col gap-3">
          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-700">What to notice</p>
            <h3 className="mt-2 text-xl font-bold leading-snug text-slate-900">
              The agent got it wrong, noticed, and tried again.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              In loop 2, it discovered that some videos were too long or had too few views. Instead of giving up or making something up, it went back and searched again. That <span className="font-semibold text-slate-900">self-correction</span> is what makes agents useful.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">What the LLM actually does</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              The "brain" of the agent (the LLM) doesn't secretly know which videos are good. Every loop, it reads the growing conversation — your request, its previous thoughts, the results from its searches — and <span className="font-semibold text-slate-900">writes its best guess for what to do next</span>. That guess becomes the next action.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Loops used</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">4</p>
              <p className="text-xs text-slate-500">iterations total</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Tools used</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">2</p>
              <p className="text-xs text-slate-500">search, open pages</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- SLIDE 7: What tools actually are ---------- */

function SlideTools() {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <SectionLabel n="06" title="Tools — what agents can actually use" />
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          An agent is only as useful as the <span className="text-indigo-600">tools</span> it is allowed to use.
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          {
            icon: "🔎",
            color: "from-sky-500 to-cyan-500",
            title: "Web search",
            desc: "Finds up-to-date information from the internet. Without this, agents only know what their model learned during training.",
            examples: ["News", "Prices", "Recent research"],
          },
          {
            icon: "🧮",
            color: "from-violet-500 to-indigo-500",
            title: "Calculator / code",
            desc: "Runs math, logic, or small programs. Critical for anything involving numbers, spreadsheets, or data.",
            examples: ["Budgets", "Statistics", "Conversions"],
          },
          {
            icon: "📄",
            color: "from-fuchsia-500 to-pink-500",
            title: "Read files",
            desc: "Reads documents, PDFs, or spreadsheets you provide. Lets an agent work on your own information.",
            examples: ["Reports", "Resumes", "Invoices"],
          },
          {
            icon: "✍️",
            color: "from-emerald-500 to-teal-500",
            title: "Write files",
            desc: "Creates new documents, spreadsheets, or code files and saves them — the agent's way of producing something you can use.",
            examples: ["Essays", "Plans", "Drafts"],
          },
          {
            icon: "📅",
            color: "from-amber-500 to-orange-500",
            title: "Calendar & email",
            desc: "Checks availability, drafts messages, or schedules meetings — always with your permission.",
            examples: ["Scheduling", "Reminders", "Drafts"],
          },
          {
            icon: "🧭",
            color: "from-rose-500 to-red-500",
            title: "Custom tools",
            desc: "Teams can build tools for their own work — a database lookup, a company API, a design system.",
            examples: ["Company data", "Internal systems"],
          },
        ].map((tool) => (
          <div key={tool.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className={cn("inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-xl text-white shadow-sm", tool.color)}>
                {tool.icon}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">{tool.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {tool.examples.map((ex) => (
                <span key={ex} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {ex}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 p-5 text-sm text-slate-700">
        <p className="leading-relaxed">
          <span className="font-semibold text-indigo-700">Teaching point:</span> Tools are what turn a "conversational" AI into a <em className="font-semibold not-italic text-slate-900">doing</em> AI. The loop is the engine; the tools are the hands. When you use an agent, spend a moment checking which tools it has enabled — that shapes what it can actually accomplish.
        </p>
      </div>
    </div>
  );
}

/* ---------- SLIDE 8: Example — research ---------- */

function Example({
  tag,
  title,
  subtitle,
  goal,
  steps,
  tools,
  whyItWorks,
  color,
}: {
  tag: string;
  title: string;
  subtitle: string;
  goal: string;
  steps: { t: string; d: string; note?: string }[];
  tools: string[];
  whyItWorks: string;
  color: "indigo" | "fuchsia" | "emerald";
}) {
  const accent = {
    indigo: { text: "text-indigo-600", chip: "bg-indigo-50 text-indigo-700 border-indigo-100", grad: "from-indigo-500 to-violet-500" },
    fuchsia: { text: "text-fuchsia-600", chip: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100", grad: "from-fuchsia-500 to-pink-500" },
    emerald: { text: "text-emerald-600", chip: "bg-emerald-50 text-emerald-700 border-emerald-100", grad: "from-emerald-500 to-teal-500" },
  }[color];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className={cn("text-sm font-semibold uppercase tracking-widest", accent.text)}>{tag}</p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">{title}</h2>
        <p className="mt-2 text-lg text-slate-600">{subtitle}</p>
      </div>

      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold", accent.chip)}>
              🎯 The goal
            </span>
            <p className="text-base font-medium text-slate-800">"{goal}"</p>
          </div>

          <ol className="space-y-2.5">
            {steps.map((s, i) => (
              <li key={s.t} className="flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5">
                <span className={cn("mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-white shadow-sm", accent.grad)}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">{s.t}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{s.d}</p>
                  {s.note && (
                    <p className="mt-1.5 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs leading-relaxed text-amber-900">
                      💡 {s.note}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="col-span-2 flex flex-col gap-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Tools this agent needs</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span key={tool} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="flex-1 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Why this is a good task for an agent</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{whyItWorks}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4 text-xs text-slate-600">
            <p>
              <span className="font-semibold text-slate-700">Classroom discussion:</span> would you trust the output directly, or would you want to verify it? What would you check?
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideExampleResearch() {
  return (
    <Example
      tag="07 · Example A"
      title="A research assistant"
      subtitle="Writing a short, sourced summary on a topic you're new to."
      goal="Write a 300-word summary of what the scientific consensus says about the Mediterranean diet and heart health, citing at least three recent studies."
      steps={[
        { t: "Plan", d: "Decides to search academic and medical sites, not general news, to find consensus sources." },
        { t: "Search", d: "Runs two web searches with different keywords to catch different angles." },
        { t: "Read", d: "Opens 5 sources and pulls out key claims, sample sizes, and conclusions." },
        { t: "Compare", d: "Notices one source disagrees with the others — flags it and searches for a sixth source to resolve.", note: "This noticing-and-revising step is the loop in action." },
        { t: "Structure", d: "Outlines the summary: definition, main findings, evidence strength, remaining questions." },
        { t: "Write & cite", d: "Drafts the 300-word summary with short citations linking back to each source." },
      ]}
      tools={["Web search", "Read web pages", "Write file"]}
      whyItWorks="Research tasks have a clear goal, multiple possible paths, and an obvious stopping point — exactly what agent loops are good at. A plain chatbot would invent sources; an agent can actually find and cite them."
      color="indigo"
    />
  );
}

/* ---------- SLIDE 9: Example — personal admin ---------- */

function SlideExampleAdmin() {
  return (
    <Example
      tag="08 · Example B"
      title="A personal admin assistant"
      subtitle="Sorting out a messy personal task that you've been postponing."
      goal="Go through my inbox from the last two weeks, pull out anything that needs a reply or an action, and give me a prioritized to-do list."
      steps={[
        { t: "Ask", d: "Asks you a couple of quick clarifying questions — what counts as 'urgent,' and whether to ignore newsletters." },
        { t: "Read", d: "Reads the subject lines and short previews of about 200 emails." },
        { t: "Sort", d: "Groups emails into categories: urgent reply, non-urgent reply, action item, receipt/confirmation, junk/newsletter." },
        { t: "Prioritize", d: "Orders the action items by deadline and importance. Emails without clear dates go into a 'this week' bucket." },
        { t: "Draft replies", d: "Writes a short suggested reply for each of the urgent emails, so you can just edit and send." },
        { t: "Produce list", d: "Saves everything into a single to-do list with dates and one-line summaries." },
      ]}
      tools={["Read email", "Write file", "Calendar"]}
      whyItWorks="Admin work is mostly sorting, filtering, and drafting — repetitive cognitive work that humans find tiring but agents handle consistently. The loop helps the agent notice when an email is ambiguous and ask for clarification instead of guessing."
      color="fuchsia"
    />
  );
}

/* ---------- SLIDE 10: Example — teaching ---------- */

function SlideExampleTeaching() {
  return (
    <Example
      tag="09 · Example C"
      title="A teaching assistant"
      subtitle="Preparing materials for a class — without replacing the teacher."
      goal="Create a 20-minute introductory activity on climate feedback loops for a class of 14-year-olds, including discussion prompts and a short formative quiz."
      steps={[
        { t: "Clarify", d: "Asks about the students' background, how much they already know, and what materials are available in the classroom." },
        { t: "Research", d: "Looks up common misconceptions about climate systems and age-appropriate analogies." },
        { t: "Design activity", d: "Drafts a think-pair-share activity using a relatable analogy (a blanket getting thicker) to explain greenhouse feedback." },
        { t: "Write prompts", d: "Creates 4 discussion prompts that move from concrete to abstract." },
        { t: "Write quiz", d: "Drafts a 5-question quiz with answers and a short note on what each question tests." },
        { t: "Reflect", d: "Re-reads the whole activity against the original goal and simplifies two sections that felt too dense." },
      ]}
      tools={["Web search", "Read files", "Write file"]}
      whyItWorks="An agent can handle the 'first draft' work of teaching — researching, structuring, writing — which frees the teacher to focus on what humans do best: choosing the right activity, adapting to the class, and guiding discussion."
      color="emerald"
    />
  );
}

/* ---------- SLIDE 11: What agents are bad at ---------- */

function SlideLimitations() {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <SectionLabel n="10" title="What agents are not good at — yet" color="rose" />
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          It's just as important to know what <span className="text-rose-600">not</span> to ask them to do.
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          {
            title: "High-stakes decisions",
            desc: "Agents don't have real judgment. Medical advice, legal choices, or major financial decisions should always involve a human expert.",
            example: "❌ 'Should I take this medication?'",
          },
          {
            title: "Truly open-ended creativity",
            desc: "Agents remix patterns they've seen. They're weak at genuinely original creative work — a new genre, a breakthrough scientific idea.",
            example: "❌ 'Invent a new sport for me'",
          },
          {
            title: "Tasks requiring real-world trust",
            desc: "Anything where reputation, relationships, or safety matter — an agent can't take responsibility for a mistake.",
            example: "❌ 'Reply to this angry customer for me'",
          },
          {
            title: "Reading very long documents perfectly",
            desc: "Agents can miss details in very long texts. They're good at summarizing, but always verify any specific claim you care about.",
            example: "⚠️ 'Find every reference to price in this 500-page contract'",
          },
          {
            title: "Math and logic at the edges",
            desc: "Simple arithmetic is fine, but long chains of reasoning or complex math can silently fail. Always check numbers.",
            example: "⚠️ 'Verify this tax calculation'",
          },
          {
            title: "Tasks with hidden rules",
            desc: "If a task depends on unwritten rules, office politics, or cultural norms, agents won't know what they don't know.",
            example: "❌ 'Negotiate a salary with my boss'",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50/60 to-white p-5">
            <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.desc}</p>
            <p className="mt-3 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-medium text-rose-700">
              {item.example}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">A simple rule</p>
        <h3 className="mt-2 text-2xl font-bold leading-snug">
          Use agents for the <span className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">work before the work</span> — research, sorting, drafting, first versions — and keep a human in the loop for anything that matters.
        </h3>
      </div>
    </div>
  );
}

/* ---------- SLIDE 12: Common misconceptions ---------- */

function SlideMisconceptions() {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <SectionLabel n="11" title="Common misconceptions" color="amber" />
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Five things people often <span className="text-amber-600">get wrong</span>.
        </h2>
      </div>

      <div className="space-y-3">
        {[
          {
            myth: '"Agents are just chatbots with extra steps."',
            truth: "A chatbot generates a reply once. An agent runs a cycle of planning, acting, and self-checking — potentially dozens of times. That cycle changes what the system can do.",
          },
          {
            myth: '"The AI knows everything; it just needs to tell me."',
            truth: "Agents don't 'know' things. They read results from tools (search, files, calculators) the same way you would. If the tools aren't there, an agent is just guessing.",
          },
          {
            myth: '"More loops = better answer."',
            truth: "More loops help up to a point, but loops also compound small errors. A well-scoped task with 3–5 loops often beats a vague task with 30 loops.",
          },
          {
            myth: '"Agents will replace people in most jobs."',
            truth: "Agents replace parts of jobs — the repetitive, research-heavy, first-draft work. The parts that need judgment, relationships, and real responsibility still need a human.",
          },
          {
            myth: '"If an agent says it, it must be true."',
            truth: "Agents can confidently state things that are wrong, especially on complex topics. Treat agent output like a well-informed intern's first draft — useful, but worth checking.",
          },
        ].map((item, i) => (
          <div key={i} className="grid grid-cols-12 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="col-span-5 rounded-xl border border-rose-200 bg-rose-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">Myth</p>
              <p className="mt-2 text-base font-medium leading-relaxed text-rose-900">{item.myth}</p>
            </div>
            <div className="col-span-1 flex items-center justify-center text-2xl text-slate-300">→</div>
            <div className="col-span-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Reality</p>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900">{item.truth}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- SLIDE 13: How to use agents well ---------- */

function SlideTips() {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <SectionLabel n="12" title="Using agents well — practical guidance" />
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Six habits that make you <span className="text-indigo-600">much better</span> at using agents.
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          {
            n: "01",
            title: "Be specific about the goal",
            desc: "Instead of 'research renewable energy,' try 'summarize the three most common criticisms of grid-scale solar, in 200 words each, using sources from 2024 onward.'",
            color: "from-indigo-500 to-violet-500",
          },
          {
            n: "02",
            title: "Give it the right tools",
            desc: "If the task needs up-to-date information, enable web search. If it involves numbers, enable a calculator. If it shouldn't use the internet, disable search.",
            color: "from-sky-500 to-cyan-500",
          },
          {
            n: "03",
            title: "Ask it to show its work",
            desc: "Many agent tools let you watch each loop. Use this. The moment it makes a wrong turn is usually visible in the trace — and you can stop it early.",
            color: "from-fuchsia-500 to-pink-500",
          },
          {
            n: "04",
            title: "Set reasonable limits",
            desc: "Agents can loop for a while. For big tasks, set a budget in advance — a maximum number of steps, or a maximum cost — and review the partial result if it hits the limit.",
            color: "from-amber-500 to-orange-500",
          },
          {
            n: "05",
            title: "Review the final output",
            desc: "Agents are assistants, not authors. Read what they produce. Check the links. Verify the numbers. Edit the tone. Then — and only then — share it.",
            color: "from-emerald-500 to-teal-500",
          },
          {
            n: "06",
            title: "Treat it like an intern",
            desc: "A good mental model: the agent is a smart, fast, slightly over-confident intern who hasn't worked in your field long. Give clear instructions, expect first-draft quality, and always review.",
            color: "from-rose-500 to-red-500",
          },
        ].map((tip) => (
          <div key={tip.n} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className={cn("absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-10 blur-2xl", tip.color)} />
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{tip.n}</p>
            <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900">{tip.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{tip.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- SLIDE 14: Summary ---------- */

function SlideSummary() {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <SectionLabel n="13" title="Summary" />
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Four things to take away from this lesson.
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {[
          {
            n: "01",
            title: "The loop is the engine.",
            desc: "Observe → Think → Act → Reflect. Repeat. That simple cycle is what turns a conversation into action. Every agent, at its core, is a version of this loop.",
            color: "from-indigo-500 to-violet-500",
          },
          {
            n: "02",
            title: "Tools are the hands.",
            desc: "An agent without tools is just a chatbot. Search, calculators, file readers, calendars — the tools you give an agent determine what it can actually accomplish.",
            color: "from-fuchsia-500 to-pink-500",
          },
          {
            n: "03",
            title: "Self-correction is the point.",
            desc: "The most useful thing about an agent isn't getting it right on the first try — it's noticing when it's wrong and trying again. That's what makes agents different from everything that came before.",
            color: "from-emerald-500 to-teal-500",
          },
          {
            n: "04",
            title: "You're still in charge.",
            desc: "Agents are powerful but imperfect. Define the goal clearly. Give it the right tools. Watch what it does. Review the output. That's how to use them well — in class, at work, and in daily life.",
            color: "from-amber-500 to-orange-500",
          },
        ].map((item) => (
          <div key={item.n} className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className={cn("absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br opacity-15 blur-3xl", item.color)} />
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400">{item.n}</p>
            <h3 className="mt-2 text-2xl font-bold leading-snug text-slate-900">{item.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-900 p-8 text-white shadow-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">Try this tomorrow</p>
        <h3 className="mt-2 text-2xl font-bold leading-snug">
          Pick one small task you've been postponing — a short research question, a messy inbox, a document to draft. Ask an agent to do the first pass. Watch the loops. Notice what it does well and where it needs you. That's how the intuition sticks.
        </h3>
      </div>
    </div>
  );
}

/* ---------- SLIDE 15: Discussion prompts ---------- */

function SlideDiscussion() {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <SectionLabel n="14" title="For class discussion" color="violet" />
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Questions to think about <span className="text-violet-600">together</span>.
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          "If you could give an agent only three tools to help you with your own work or studies, which three would you pick — and why?",
          "Think of a task you did recently that involved multiple steps. How would you describe it as an observe-think-act-reflect loop?",
          "What's a task that an agent could help with in your school or workplace? What's a task where using an agent would be a bad idea? What's the difference?",
          "If an agent produces a really convincing-sounding answer with links and numbers, how would you go about checking whether it's actually correct?",
          "Agents can now do in minutes what used to take hours of research. What do you think people will do with the time they save — in education, at work, in life?",
          "An agent is told to do something that would break a rule (for example, write a fake review). What should happen: should it refuse, should it ask, or should it do it and let the user decide?",
        ].map((q, i) => (
          <div key={i} className="flex gap-4 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/60 to-white p-5">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white shadow-sm">
              {i + 1}
            </div>
            <p className="text-base leading-relaxed text-slate-800">{q}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- SLIDE 16: End ---------- */

function SlideEnd() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 text-center">
      <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-4xl text-white shadow-xl shadow-indigo-200">
        ↻
      </div>
      <h2 className="text-6xl font-bold tracking-tight text-slate-900">
        Observe. Think. Act. Reflect.
      </h2>
      <p className="max-w-2xl text-xl leading-relaxed text-slate-600">
        A simple idea, and one of the most useful ways to use AI today.
        <br />
        <span className="text-slate-500">Thank you.</span>
      </p>

      <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
        <kbd className="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-700 shadow-sm">←</kbd>
        <span>to review</span>
        <span className="text-slate-300">·</span>
        <kbd className="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-700 shadow-sm">→</kbd>
        <span>to restart</span>
      </div>
    </div>
  );
}

/* ---------- App ---------- */

const slides = [
  SlideTitle,
  SlideWhyNow,
  SlideAnalogy,
  SlideDefinition,
  SlideTheLoop,
  SlideInside,
  SlideTools,
  SlideExampleResearch,
  SlideExampleAdmin,
  SlideExampleTeaching,
  SlideLimitations,
  SlideMisconceptions,
  SlideTips,
  SlideSummary,
  SlideDiscussion,
  SlideEnd,
];

export default function App() {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const go = useCallback(
    (dir: number) => {
      setIndex((i) => (i + dir + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Home") {
        setIndex(0);
      } else if (e.key === "End") {
        setIndex(total - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, total]);

  const Current = slides[index];

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-100">
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-4 py-6">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-300/40">
          <SlideChrome index={index} total={total}>
            <Current />
          </SlideChrome>

          <button
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-md backdrop-blur transition hover:bg-white hover:text-indigo-600"
          >
            ←
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-md backdrop-blur transition hover:bg-white hover:text-indigo-600"
          >
            →
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="text-sm text-slate-500">
            Use <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-xs text-slate-700 shadow-sm">←</kbd>{" "}
            <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-xs text-slate-700 shadow-sm">→</kbd> or click the arrows.
          </div>
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === index
                    ? "w-8 bg-gradient-to-r from-indigo-500 to-fuchsia-500"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
