import { useState } from 'react';
import { ChevronRight, ChevronLeft, BookOpen, Brain, Zap, Target } from 'lucide-react';

interface Section {
  id: string;
  title: string;
  subtitle?: string;
  type: 'cover' | 'content';
  number?: string;
  content: Record<string, any>;
}

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);

  const sections: Section[] = [
    {
      id: 'cover',
      title: 'Understanding AI Agents',
      subtitle: 'How AI systems plan, use tools, and take action for you.',
      type: 'cover',
      content: {
        main: 'Understanding AI Agents',
        whatYouWillUnderstand: 'What an AI agent is, in plain language.',
        whatYouWillSee: 'How agents use goals, tools, and repeated steps to move work forward.',
        whatYouWillDo: 'Use AI agents more effectively, with better judgment and clearer limits.'
      }
    },
    {
      id: '01',
      number: '01',
      title: 'What Is an Agent?',
      type: 'content',
      content: {
        main: 'An agent is an AI system that can work toward a goal.',
        description: 'An agent does more than answer one question. It can understand a goal, plan steps, use tools, read the results, and continue until the task is done or until it needs human input.',
        definition: 'An AI agent is a system that can pursue a goal, decide what to do next, take action through tools, and use feedback to continue the work.',
        notAgent: ['A calculator', 'A search box', 'A chatbot that only writes a reply'],
        isAgent: ['A system that plans, uses tools, checks results, and keeps moving toward a goal'],
        features: [
          { title: 'Goal-driven', desc: 'you describe the outcome you want.' },
          { title: 'Tool-using', desc: 'it can search, read, calculate, write, or connect to systems.' },
          { title: 'Step-by-step', desc: 'it breaks work into smaller actions.' },
          { title: 'Feedback-aware', desc: 'it uses results to decide what to do next.' },
          { title: 'Permission-sensitive', desc: 'stronger actions need clearer boundaries.' }
        ]
      }
    },
    {
      id: '02',
      number: '02',
      title: 'Why Agents Are Different From Chatbots',
      type: 'content',
      content: {
        main: 'A chatbot gives an answer. An agent works through a task.',
        chatbot: {
          title: 'Chatbot era',
          subtitle: '"Here is an answer."',
          description: 'You ask a question. The AI writes a reply. It can explain, summarize, brainstorm, and draft text. But it usually does not act on your files, systems, calendar, browser, or workflow.',
          uses: ['Write an email draft', 'Summarize a document', 'Explain a concept', 'Brainstorm ideas']
        },
        agent: {
          title: 'Agent era',
          subtitle: '"I will work through this for you."',
          description: 'You describe a goal. The agent plans the steps, uses tools, checks results, and continues until it finishes or needs clarification.',
          uses: ['Search and compare sources', 'Read files and extract action items', 'Run calculations', 'Draft and save outputs', 'Check its work against the goal']
        },
        keyIdea: 'Agents are not just "smarter chatbots." They are AI systems designed to move from conversation into action.'
      }
    },
    {
      id: '03',
      number: '03',
      title: 'The Agent Loop',
      type: 'content',
      content: {
        main: 'Agents move work forward through a repeating loop.',
        description: 'Most agent work follows a simple pattern: observe, think, act, and check.',
        steps: [
          {
            number: '1',
            title: 'Observe',
            description: 'The agent reads the goal, the available context, previous results, tool outputs, and any instructions from the user.',
            example: 'it notices which emails are unread, which ones have deadlines, and which ones may need a reply.'
          },
          {
            number: '2',
            title: 'Think',
            description: 'The agent decides the next useful step.',
            example: 'it decides to group emails by urgency before drafting replies.'
          },
          {
            number: '3',
            title: 'Act',
            description: 'The agent uses a tool.',
            example: 'it searches the web, reads a file, runs a calculation, writes a draft, or updates a list.'
          },
          {
            number: '4',
            title: 'Check',
            description: 'The agent compares the result with the original goal.',
            example: 'it checks whether the to-do list is complete, whether anything is ambiguous, and whether it should ask the user before continuing.'
          }
        ],
        keyIdea: 'The loop is what makes agents useful. They can keep working through a task instead of stopping after one reply.'
      }
    },
    {
      id: '04',
      number: '04',
      title: 'Tools Agents Can Use',
      type: 'content',
      content: {
        main: 'An agent is only as useful as the tools it is allowed to use.',
        description: 'The agent loop gives structure. Tools give the agent hands.',
        tools: [
          {
            title: 'Web search',
            description: 'Finds current information from the internet.',
            uses: ['News', 'Prices', 'Recent research', 'Public sources']
          },
          {
            title: 'Calculator or code',
            description: 'Runs math, logic, or small programs.',
            uses: ['Budgets', 'Statistics', 'Conversions', 'Data checks']
          },
          {
            title: 'Read files',
            description: 'Reads documents, PDFs, spreadsheets, or notes you provide.',
            uses: ['Reports', 'Contracts', 'Resumes', 'Invoices']
          },
          {
            title: 'Write files',
            description: 'Creates new documents, plans, spreadsheets, drafts, or code files.',
            uses: ['Summaries', 'Checklists', 'Drafts', 'Teaching materials']
          },
          {
            title: 'Calendar and email',
            description: 'Checks availability, drafts messages, or organizes follow-up.',
            uses: ['Scheduling', 'Reminders', 'Reply drafts', 'Meeting preparation']
          },
          {
            title: 'Custom tools',
            description: 'Connects to company systems, databases, APIs, or internal workflows.',
            uses: ['Company records', 'Customer data', 'Internal dashboards', 'Team-specific processes']
          }
        ],
        keyIdea: 'The loop is the engine. Tools are the hands. What an agent can do depends on what tools it has and what permissions you give it.'
      }
    },
    {
      id: '05',
      number: '05',
      title: 'Personal Admin Assistant',
      type: 'content',
      content: {
        main: 'A practical example: sorting out a messy inbox.',
        goal: 'Review recent inbox items, find anything that needs a reply or action, and produce a prioritized to-do list.',
        steps: [
          { number: '1', title: 'Ask', description: 'It asks what counts as urgent and whether to ignore newsletters or automated messages.' },
          { number: '2', title: 'Read', description: 'It reviews subject lines, previews, dates, and sender information.' },
          { number: '3', title: 'Sort', description: 'It groups emails into categories such as urgent reply, non-urgent reply, action item, receipt, confirmation, or newsletter.' },
          { number: '4', title: 'Prioritize', description: 'It orders the action items by deadline, importance, and likely effort.' },
          { number: '5', title: 'Draft replies', description: 'It prepares reply drafts for messages that need a response.' },
          { number: '6', title: 'Produce the list', description: 'It saves a single to-do list with dates, summaries, and suggested next steps.' }
        ],
        why: 'Administrative work often involves sorting, filtering, summarizing, and drafting. Agents can reduce backlog and prepare the first version. The user still reviews the list, edits replies, and decides what actually gets sent.'
      }
    },
    {
      id: '06',
      number: '06',
      title: 'Research Assistant',
      type: 'content',
      content: {
        main: 'A practical example: preparing a sourced summary.',
        goal: 'Write a short, sourced summary of what recent research says about the Mediterranean diet and heart health.',
        steps: [
          { number: '1', title: 'Plan', description: 'It decides what sources are likely to be credible.' },
          { number: '2', title: 'Search', description: 'It searches for recent studies, medical organizations, and review articles.' },
          { number: '3', title: 'Read', description: 'It opens sources and extracts key claims, dates, sample sizes, and conclusions.' },
          { number: '4', title: 'Compare', description: 'It checks whether sources agree or disagree.' },
          { number: '5', title: 'Structure', description: 'It organizes the answer into main findings, evidence strength, and open questions.' },
          { number: '6', title: 'Draft with citations', description: 'It writes a concise summary and links each claim back to a source.' }
        ],
        why: 'Research tasks have a clear goal, multiple possible paths, and a natural stopping point. Agents can search, compare, summarize, and cite. The user still needs to check source quality, context, and any claim that matters.'
      }
    },
    {
      id: '07',
      number: '07',
      title: 'Where Human Judgment Is Needed',
      type: 'content',
      content: {
        main: 'Agents can help, but they should not own the final decision.',
        description: 'An agent can pursue a goal, plan steps, and take action for you. That is useful, and it is also why judgment, permission, and responsibility matter.',
        areas: [
          {
            title: 'High-stakes decisions',
            guidance: 'Use agents to compare options. Keep medical, legal, and financial decisions human-approved.'
          },
          {
            title: 'Irreversible actions',
            guidance: 'Use agents to prepare the next step. Confirm before sending, buying, deleting, or committing.'
          },
          {
            title: 'Sensitive communication',
            guidance: 'Use agents to draft and de-escalate. Review anything involving trust, conflict, or reputation.'
          },
          {
            title: 'Long or critical documents',
            guidance: 'Use agents to search and summarize. Verify important claims and missing details.'
          },
          {
            title: 'Numbers and formal logic',
            guidance: 'Use agents to calculate and explain assumptions. Check results before relying on them.'
          },
          {
            title: 'Hidden context',
            guidance: 'Use agents to prepare scenarios. Humans supply politics, relationships, timing, and judgment.'
          }
        ],
        simpleRule: 'Delegate preparation. Keep authority, accountability, and final approval with people.'
      }
    },
    {
      id: 'foundations',
      number: '08',
      title: 'The Five Foundations',
      type: 'content',
      content: {
        main: 'The human foundations that make AI agents truly useful.',
        description: 'Tools and hacks sit on top. But what supports them — and what separates leaders who use AI well from those who do not — are five human foundations.',
        pyramid: ['Hacks', 'Tools', 'Foundations'],
        foundations: [
          {
            number: '1',
            title: 'Communication skills',
            description: 'Clear, specific, well-framed instructions. Agents amplify the quality of your input. Vague asks produce vague results.'
          },
          {
            number: '2',
            title: 'Delegation skills',
            description: 'Knowing what to hand off, what to keep, and how to define a successful outcome. Treat the agent like a capable team member.'
          },
          {
            number: '3',
            title: 'Understanding what good looks like',
            description: 'You cannot judge an output if you have no internal standard. Strong taste and clear quality criteria are essential.'
          },
          {
            number: '4',
            title: 'Mental clarity',
            description: 'Thinking clearly about goals, priorities, and trade-offs. Agents accelerate execution — they do not replace your thinking.'
          },
          {
            number: '5',
            title: 'Multi tasking',
            description: 'Orchestrating several agent-assisted workflows in parallel, while staying focused on what matters most.'
          }
        ],
        keyIdea: 'New tools and hacks come and go. The foundations are what compound over time.'
      }
    },
    {
      id: '08',
      number: '09',
      title: 'Common Misconceptions',
      type: 'content',
      content: {
        main: 'Five things people often misunderstand about agents.',
        myths: [
          {
            myth: 'Agents are just chatbots with extra steps.',
            reality: 'A chatbot usually gives one reply. An agent works through a task by planning, using tools, checking results, and continuing.'
          },
          {
            myth: 'The AI already knows everything.',
            reality: 'Agents still need tools and sources. If they do not have access to the right information, they may guess or give outdated answers.'
          },
          {
            myth: 'More loops always mean a better answer.',
            reality: 'More steps can help, but they can also amplify errors. A clear goal with a few useful steps is often better than a vague goal with many loops.'
          },
          {
            myth: 'Agents will replace people in most jobs.',
            reality: 'Agents are better at parts of work: searching, sorting, drafting, checking, and preparing. Work that requires judgment, trust, responsibility, and relationships still needs people.'
          },
          {
            myth: 'If an agent says it confidently, it must be true.',
            reality: 'Agents can sound confident and still be wrong. Treat the output as a prepared first version, not as final truth.'
          }
        ]
      }
    },
    {
      id: '09',
      number: '10',
      title: 'Six Habits for Using Agents Well',
      type: 'content',
      content: {
        main: 'Good results usually come from good delegation.',
        habits: [
          {
            number: '1',
            title: 'Be specific about the goal',
            description: 'Instead of "research renewable energy," ask for a focused outcome, audience, length, source type, and decision purpose.'
          },
          {
            number: '2',
            title: 'Give it the right tools',
            description: 'If the task needs current information, allow search. If it involves numbers, use calculation. If it depends on your own material, provide the files.'
          },
          {
            number: '3',
            title: 'Ask it to show the work path',
            description: 'When possible, review what the agent searched, read, changed, or produced. This helps you catch wrong turns early.'
          },
          {
            number: '4',
            title: 'Set reasonable limits',
            description: 'For larger tasks, define time, cost, number of steps, or scope. Ask for a partial result if the task becomes too broad.'
          },
          {
            number: '5',
            title: 'Review the final output',
            description: 'Check links, numbers, claims, tone, and fit for purpose before sharing or acting on the result.'
          },
          {
            number: '6',
            title: 'Treat it like a capable junior assistant',
            description: 'Give clear instructions. Expect useful first drafts. Keep responsibility for the final decision.'
          }
        ]
      }
    },
    {
      id: '10',
      number: '11',
      title: 'Summary',
      type: 'content',
      content: {
        main: 'Four things to take away.',
        keyTakeaways: [
          {
            number: '1',
            title: 'Agents work toward goals.',
            description: 'They are designed to move beyond one reply and work through a task.'
          },
          {
            number: '2',
            title: 'The loop is the engine.',
            description: 'Observe, think, act, check, and repeat. This pattern helps the agent make progress step by step.'
          },
          {
            number: '3',
            title: 'Tools define what the agent can actually do.',
            description: 'Search, files, calculators, calendars, email, and company systems shape the agent\'s real capabilities.'
          },
          {
            number: '4',
            title: 'Human judgment still matters.',
            description: 'Agents can prepare, compare, draft, and check. People still hold authority, accountability, and final approval.'
          }
        ],
        callToAction: 'Pick one small task you have been postponing. Ask an agent to prepare the first pass. Watch what it does well, where it struggles, and where your judgment is still needed.'
      }
    }
  ];

  const nextSection = () => {
    setCurrentSection((prev) => (prev + 1) % sections.length);
  };

  const prevSection = () => {
    setCurrentSection((prev) => (prev - 1 + sections.length) % sections.length);
  };

  const goToSection = (index: number) => {
    setCurrentSection(index);
  };

  const currentContent = sections[currentSection];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-zinc-50 overflow-hidden">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="absolute top-1/2 -left-40 h-96 w-96 rounded-full bg-indigo-200/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-purple-200/15 blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/75 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-base font-bold text-slate-900 leading-tight">Understanding AI Agents</h1>
                <p className="text-xs text-slate-500 leading-tight">Executive Learning Series</p>
              </div>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <div className="h-1.5 w-32 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500"
                  style={{ width: `${((currentSection + 1) / sections.length) * 100}%` }}
                />
              </div>
              <span className="text-sm font-medium text-slate-600 tabular-nums">
                {String(currentSection + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
        {currentContent.type === 'cover' ? (
          // Cover Page
          <div className="flex min-h-[calc(100vh-200px)] flex-col items-center justify-center space-y-12 text-center">
            <div className="space-y-6">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-2xl shadow-blue-200/50">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl font-bold tracking-tight text-slate-900 md:text-6xl">
                  {currentContent.content.main}
                </h1>
                <p className="text-xl text-slate-600">
                  {currentContent.subtitle}
                </p>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="space-y-3 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-8 text-left">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900">What you will understand</h3>
                <p className="text-slate-600">{currentContent.content.whatYouWillUnderstand}</p>
              </div>

              <div className="space-y-3 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-8 text-left">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-slate-900">What you will see</h3>
                <p className="text-slate-600">{currentContent.content.whatYouWillSee}</p>
              </div>

              <div className="space-y-3 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 text-left">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
                  <Target className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-slate-900">What you will be able to do</h3>
                <p className="text-slate-600">{currentContent.content.whatYouWillDo}</p>
              </div>
            </div>
          </div>
        ) : (
          // Content Pages
          <div className="relative space-y-12">
            <div className="space-y-5">
              {currentContent.number && (
                <>
                  <div className="flex items-center gap-3">
                    <div className="h-px w-12 bg-gradient-to-r from-blue-500 to-indigo-600" />
                    <span className="text-sm font-semibold tracking-[0.2em] text-blue-600 uppercase">
                      Chapter {currentContent.number}
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
                    {currentContent.title}
                  </h2>
                </>
              )}
            </div>

            <div className="space-y-8">
              {/* Section 01 */}
              {currentSection === 1 && (
                <div className="space-y-8">
                  <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                    <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>
                    <p className="mt-4 text-slate-700">{currentContent.content.description}</p>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-slate-900">A simple definition</h3>
                    <div className="rounded-2xl border-2 border-blue-500/30 bg-blue-50 p-8">
                      <p className="text-slate-800">{currentContent.content.definition}</p>
                    </div>
                  </div>

                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-slate-900">Not an agent</h3>
                      <ul className="space-y-2">
                        {currentContent.content.notAgent.map((item: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-700">
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-red-500 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-slate-900">Is an agent</h3>
                      <ul className="space-y-2">
                        {currentContent.content.isAgent.map((item: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-700">
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-green-500 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-slate-900">Key features</h3>
                    <div className="grid gap-4">
                      {currentContent.content.features.map((feature: any, idx: number) => (
                        <div key={idx} className="rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md transition-shadow">
                          <p className="font-semibold text-slate-900">{feature.title}</p>
                          <p className="text-slate-600 text-sm">{feature.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Section 02 */}
              {currentSection === 2 && (
                <div className="space-y-8">
                  <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>

                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 space-y-4">
                      <h3 className="text-2xl font-bold text-slate-900">{currentContent.content.chatbot.title}</h3>
                      <p className="text-sm font-semibold text-slate-600 italic">{currentContent.content.chatbot.subtitle}</p>
                      <p className="text-slate-700">{currentContent.content.chatbot.description}</p>
                      <div className="pt-4 border-t border-slate-200">
                        <p className="text-sm font-semibold text-slate-900 mb-3">Common uses:</p>
                        <ul className="space-y-2">
                          {currentContent.content.chatbot.uses.map((use: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                              {use}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-2xl border-2 border-blue-500/30 bg-blue-50 p-8 space-y-4">
                      <h3 className="text-2xl font-bold text-slate-900">{currentContent.content.agent.title}</h3>
                      <p className="text-sm font-semibold text-blue-600 italic">{currentContent.content.agent.subtitle}</p>
                      <p className="text-slate-700">{currentContent.content.agent.description}</p>
                      <div className="pt-4 border-t border-blue-200">
                        <p className="text-sm font-semibold text-slate-900 mb-3">Common uses:</p>
                        <ul className="space-y-2">
                          {currentContent.content.agent.uses.map((use: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                              {use}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
                    <p className="font-semibold text-slate-900">Key idea</p>
                    <p className="mt-2 text-slate-700">{currentContent.content.keyIdea}</p>
                  </div>
                </div>
              )}

              {/* Section 03 */}
              {currentSection === 3 && (
                <div className="space-y-8">
                  <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                    <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>
                    <p className="mt-2 text-slate-700">{currentContent.content.description}</p>
                  </div>

                  {/* Animated Loop Visualization */}
                  <div className="relative rounded-2xl border border-slate-200 bg-white p-8 md:p-12">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                      {/* SVG Loop Diagram */}
                      <div className="flex-shrink-0">
                        <svg
                          viewBox="0 0 400 400"
                          className="w-80 h-80 md:w-96 md:h-96"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <defs>
                            {/* Gradient for the loop path */}
                            <linearGradient id="loopGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#3b82f6" />
                              <stop offset="25%" stopColor="#6366f1" />
                              <stop offset="50%" stopColor="#8b5cf6" />
                              <stop offset="75%" stopColor="#a855f7" />
                              <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                            
                            {/* Arrow marker */}
                            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                              <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1" />
                            </marker>
                            
                            {/* Glow filter */}
                            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                              <feGaussianBlur stdDeviation="4" result="blur" />
                              <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                          </defs>

                          {/* Background circle */}
                          <circle
                            cx="200"
                            cy="200"
                            r="140"
                            fill="none"
                            stroke="#e2e8f0"
                            strokeWidth="2"
                            strokeDasharray="8 8"
                          />

                          {/* Animated loop path - rotating highlight (1 -> 2 -> 3 -> 4) */}
                          <circle
                            cx="200"
                            cy="200"
                            r="140"
                            fill="none"
                            stroke="url(#loopGradient)"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray="220 660"
                          >
                            <animateTransform
                              attributeName="transform"
                              type="rotate"
                              from="-90 200 200"
                              to="270 200 200"
                              dur="4s"
                              repeatCount="indefinite"
                            />
                          </circle>

                          {/* Step 1: Observe (Top) */}
                          <g className="cursor-pointer">
                            <circle
                              cx="200"
                              cy="60"
                              r="45"
                              fill="white"
                              stroke="#3b82f6"
                              strokeWidth="3"
                              className="hover:scale-110 transition-transform"
                              style={{ transformOrigin: '200px 60px' }}
                            />
                            <text x="200" y="55" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="700">1. Observe</text>
                            <text x="200" y="75" textAnchor="middle" fill="#64748b" fontSize="10">Read & Notice</text>
                          </g>

                          {/* Step 2: Think (Right) */}
                          <g className="cursor-pointer">
                            <circle
                              cx="340"
                              cy="200"
                              r="45"
                              fill="white"
                              stroke="#6366f1"
                              strokeWidth="3"
                              className="hover:scale-110 transition-transform"
                              style={{ transformOrigin: '340px 200px' }}
                            />
                            <text x="340" y="195" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="700">2. Think</text>
                            <text x="340" y="215" textAnchor="middle" fill="#64748b" fontSize="10">Decide Next</text>
                          </g>

                          {/* Step 3: Act (Bottom) */}
                          <g className="cursor-pointer">
                            <circle
                              cx="200"
                              cy="340"
                              r="45"
                              fill="white"
                              stroke="#8b5cf6"
                              strokeWidth="3"
                              className="hover:scale-110 transition-transform"
                              style={{ transformOrigin: '200px 340px' }}
                            />
                            <text x="200" y="335" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="700">3. Act</text>
                            <text x="200" y="355" textAnchor="middle" fill="#64748b" fontSize="10">Use Tools</text>
                          </g>

                          {/* Step 4: Check (Left) */}
                          <g className="cursor-pointer">
                            <circle
                              cx="60"
                              cy="200"
                              r="45"
                              fill="white"
                              stroke="#a855f7"
                              strokeWidth="3"
                              className="hover:scale-110 transition-transform"
                              style={{ transformOrigin: '60px 200px' }}
                            />
                            <text x="60" y="195" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="700">4. Check</text>
                            <text x="60" y="215" textAnchor="middle" fill="#64748b" fontSize="10">Compare Goal</text>
                          </g>

                          {/* Center label */}
                          <text x="200" y="195" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">Repeating</text>
                          <text x="200" y="215" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">Loop ↻</text>
                        </svg>
                      </div>

                      {/* Steps Details */}
                      <div className="flex-1 space-y-6">
                        {currentContent.content.steps.map((step: any, idx: number) => {
                          const colors = [
                            { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', number: 'bg-blue-500' },
                            { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600', number: 'bg-indigo-500' },
                            { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-600', number: 'bg-purple-500' },
                            { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-600', number: 'bg-violet-500' }
                          ];
                          const color = colors[idx];
                          return (
                            <div key={idx} className={`rounded-xl border ${color.border} ${color.bg} p-6 hover:shadow-md transition-shadow`}>
                              <div className="flex items-start gap-4">
                                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${color.number} text-white font-bold flex-shrink-0`}>
                                  {step.number}
                                </div>
                                <div className="flex-1">
                                  <h4 className={`text-lg font-bold ${color.text}`}>{step.title}</h4>
                                  <p className="mt-2 text-slate-700 text-sm">{step.description}</p>
                                  <div className="mt-3 rounded-lg bg-white/60 p-3 border border-slate-200/50">
                                    <p className="text-xs text-slate-600 italic">Example: {step.example}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
                    <p className="font-semibold text-slate-900">Key idea</p>
                    <p className="mt-2 text-slate-700">{currentContent.content.keyIdea}</p>
                  </div>
                </div>
              )}

              {/* Section 04 */}
              {currentSection === 4 && (
                <div className="space-y-8">
                  <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                    <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>
                    <p className="mt-2 text-slate-700">{currentContent.content.description}</p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    {currentContent.content.tools.map((tool: any, idx: number) => (
                      <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-6 hover:shadow-lg transition-shadow">
                        <h4 className="text-lg font-bold text-slate-900">{tool.title}</h4>
                        <p className="mt-2 text-slate-700">{tool.description}</p>
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <p className="text-xs font-semibold text-slate-600 uppercase">Useful for:</p>
                          <ul className="mt-2 space-y-1">
                            {tool.uses.map((use: string, useIdx: number) => (
                              <li key={useIdx} className="text-sm text-slate-600 flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-blue-500" />
                                {use}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
                    <p className="font-semibold text-slate-900">Key idea</p>
                    <p className="mt-2 text-slate-700">{currentContent.content.keyIdea}</p>
                  </div>
                </div>
              )}

              {/* Section 05 */}
              {currentSection === 5 && (
                <div className="space-y-8">
                  <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>

                  <div className="rounded-2xl border-2 border-blue-500/30 bg-blue-50 p-8">
                    <h3 className="text-lg font-bold text-slate-900">Goal</h3>
                    <p className="mt-2 text-slate-700">{currentContent.content.goal}</p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-slate-900">How the agent works</h3>
                    {currentContent.content.steps.map((step: any, idx: number) => (
                      <div key={idx} className="rounded-xl border border-slate-200 bg-white p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-4">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600 flex-shrink-0">{step.number}</span>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900">{step.title}</p>
                            <p className="mt-1 text-slate-600">{step.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-8">
                    <h3 className="text-lg font-bold text-slate-900">Why this works well</h3>
                    <p className="mt-3 text-slate-700">{currentContent.content.why}</p>
                  </div>
                </div>
              )}

              {/* Section 06 */}
              {currentSection === 6 && (
                <div className="space-y-8">
                  <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>

                  <div className="rounded-2xl border-2 border-blue-500/30 bg-blue-50 p-8">
                    <h3 className="text-lg font-bold text-slate-900">Goal</h3>
                    <p className="mt-2 text-slate-700">{currentContent.content.goal}</p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-slate-900">How the agent works</h3>
                    {currentContent.content.steps.map((step: any, idx: number) => (
                      <div key={idx} className="rounded-xl border border-slate-200 bg-white p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-4">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600 flex-shrink-0">{step.number}</span>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900">{step.title}</p>
                            <p className="mt-1 text-slate-600">{step.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-8">
                    <h3 className="text-lg font-bold text-slate-900">Why this works well</h3>
                    <p className="mt-3 text-slate-700">{currentContent.content.why}</p>
                  </div>
                </div>
              )}

              {/* Section 07 */}
              {currentSection === 7 && (
                <div className="space-y-8">
                  <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>
                  <p className="text-slate-700">{currentContent.content.description}</p>

                  <div className="grid gap-6">
                    {currentContent.content.areas.map((area: any, idx: number) => (
                      <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-lg transition-shadow">
                        <h3 className="text-lg font-bold text-slate-900">{area.title}</h3>
                        <p className="mt-3 text-slate-700">{area.guidance}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border-2 border-green-500/30 bg-green-50 p-8">
                    <h3 className="text-lg font-bold text-slate-900">Simple rule</h3>
                    <p className="mt-2 text-lg text-slate-800">{currentContent.content.simpleRule}</p>
                  </div>
                </div>
              )}

              {/* Section 08 - The Five Foundations */}
              {currentSection === 8 && (
                <div className="space-y-10">
                  <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                    <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>
                    <p className="mt-3 text-slate-700">{currentContent.content.description}</p>
                  </div>

                  {/* Pyramid Visualization */}
                  <div className="grid gap-10 lg:grid-cols-5 items-center">
                    {/* Left: Pyramid */}
                    <div className="lg:col-span-2 flex flex-col items-center justify-center py-8">
                      <svg
                        viewBox="0 0 400 370"
                        className="w-full max-w-sm drop-shadow-xl"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          <linearGradient id="gradHacks" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#dc6b6b" />
                            <stop offset="100%" stopColor="#a53030" />
                          </linearGradient>
                          <linearGradient id="gradTools" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#a53030" />
                            <stop offset="100%" stopColor="#7f1d1d" />
                          </linearGradient>
                          <linearGradient id="gradFoundations" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#7f1d1d" />
                            <stop offset="100%" stopColor="#450a0a" />
                          </linearGradient>
                          <filter id="pyramidShadow" x="-10%" y="-5%" width="120%" height="115%">
                            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#450a0a" floodOpacity="0.25" />
                          </filter>
                        </defs>

                        <g filter="url(#pyramidShadow)">
                          {/* Hacks – top tier */}
                          <polygon
                            points="200,20 142,130 258,130"
                            fill="url(#gradHacks)"
                          />
                          {/* Tools – middle tier */}
                          <polygon
                            points="142,134 84,244 316,244 258,134"
                            fill="url(#gradTools)"
                          />
                          {/* Foundations – bottom tier */}
                          <polygon
                            points="84,248 20,360 380,360 316,248"
                            fill="url(#gradFoundations)"
                          />
                        </g>

                        {/* Divider lines */}
                        <line x1="140" y1="132" x2="260" y2="132" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                        <line x1="82" y1="246" x2="318" y2="246" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

                        {/* Labels */}
                        <text x="200" y="95" textAnchor="middle" fill="white" fontWeight="700" fontSize="22" fontFamily="system-ui, sans-serif" letterSpacing="0.05em">Hacks</text>
                        <text x="200" y="202" textAnchor="middle" fill="white" fontWeight="700" fontSize="26" fontFamily="system-ui, sans-serif" letterSpacing="0.05em">Tools</text>
                        <text x="200" y="318" textAnchor="middle" fill="white" fontWeight="700" fontSize="30" fontFamily="system-ui, sans-serif" letterSpacing="0.04em">Foundations</text>
                      </svg>
                      <p className="mt-8 text-center text-sm italic text-slate-500 max-w-xs">
                        Hacks and tools are the visible tip. <br />Foundations carry the weight.
                      </p>
                    </div>

                    {/* Right: 5 Foundations list */}
                    <div className="lg:col-span-3 space-y-4">
                      {currentContent.content.foundations.map((item: any, idx: number) => (
                        <div
                          key={idx}
                          className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 hover:border-rose-300 hover:shadow-xl transition-all duration-300"
                        >
                          {/* Decorative left bar */}
                          <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-rose-500 to-rose-900 opacity-70 group-hover:w-1.5 transition-all" />
                          <div className="flex items-start gap-5 pl-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-rose-900 text-xl font-bold text-white shadow-md flex-shrink-0">
                              {item.number}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-slate-900 group-hover:text-rose-900 transition-colors">
                                {item.title}
                              </h4>
                              <p className="mt-1.5 text-slate-600 leading-relaxed">{item.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-8">
                    <p className="font-semibold text-slate-900">Key idea</p>
                    <p className="mt-2 text-slate-700">{currentContent.content.keyIdea}</p>
                  </div>
                </div>
              )}

              {/* Section 09 - Common Misconceptions */}
              {currentSection === 9 && (
                <div className="space-y-8">
                  <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>

                  <div className="grid gap-6">
                    {currentContent.content.myths.map((item: any, idx: number) => (
                      <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-lg transition-shadow">
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-600 flex-shrink-0">✕</span>
                            <div className="flex-1">
                              <p className="font-semibold text-slate-900">Myth {idx + 1}: "{item.myth}"</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3 pl-11">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-600 flex-shrink-0">✓</span>
                            <div className="flex-1">
                              <p className="text-slate-700"><strong>Reality:</strong> {item.reality}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Section 10 - Six Habits */}
              {currentSection === 10 && (
                <div className="space-y-8">
                  <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>

                  <div className="grid gap-6">
                    {currentContent.content.habits.map((habit: any, idx: number) => (
                      <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-600 flex-shrink-0">
                            {habit.number}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-slate-900">{habit.title}</h4>
                            <p className="mt-2 text-slate-700">{habit.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Section 11 - Summary */}
              {currentSection === 11 && (
                <div className="space-y-8">
                  <p className="text-lg font-semibold text-slate-900">{currentContent.content.main}</p>

                  <div className="grid gap-6">
                    {currentContent.content.keyTakeaways.map((takeaway: any, idx: number) => (
                      <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-start gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-lg font-bold text-white flex-shrink-0">
                            {takeaway.number}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-slate-900">{takeaway.title}</h4>
                            <p className="mt-2 text-slate-700">{takeaway.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border-2 border-emerald-500/30 bg-emerald-50 p-8">
                    <h3 className="text-lg font-bold text-slate-900">Try this tomorrow</h3>
                    <p className="mt-3 text-slate-700">{currentContent.content.callToAction}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <div className="sticky bottom-0 z-40 border-t border-slate-200/60 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={prevSection}
              disabled={currentSection === 0}
              className="group flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
            >
              <ChevronLeft className="h-5 w-5 group-hover:-translate-x-0.5 transition-transform" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            {/* Progress dots - Hidden on small screens */}
            <div className="hidden items-center gap-2 md:flex">
              {sections.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSection(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentSection
                      ? 'w-10 bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md shadow-blue-500/40'
                      : 'w-2 bg-slate-300 hover:bg-slate-400 hover:w-3'
                  }`}
                  title={s.title}
                />
              ))}
            </div>

            <button
              onClick={nextSection}
              disabled={currentSection === sections.length - 1}
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 font-medium text-white hover:shadow-xl hover:shadow-blue-500/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile section indicator */}
          <div className="mt-3 flex items-center justify-center gap-2 md:hidden">
            <span className="text-xs font-medium text-slate-600">
              Section {currentSection + 1} of {sections.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
