export const productContent = {
  veda: {
    h1: 'Veda',
    tag: 'AI Learning Design Copilot',
    lede: 'Describe the course you need. Veda builds the blueprint, writes the content, and hands back a Storyline-native package you can open and edit.',
    intro: [
      'Learning teams spend most of their time on the middle of the process: turning an approved outline into storyboards, then storyboards into a built course. The thinking happens at the start and the polish happens at the end, and the long stretch between the two is mechanical.',
      'Veda is a conversational copilot for that stretch. You talk to it the way you would brief a designer — the audience, the objective, the constraints, the tone — and it builds the structure, drafts the content and produces a package in the format your team already uses.',
    ],
    sections: [
      { h2: 'How it works', list: [
        '**Discovery by conversation** — Veda asks what it needs rather than giving you a form.',
        '**A blueprint you approve** — objectives, module structure, assessment strategy, before anything is built.',
        '**Storyline-native output** — not a PDF of a storyboard, a package your developers open in Articulate.',
        '**Iteration in place** — change the audience or the length and the course rebuilds around it.',
      ]},
      { h2: 'Who it is for', body: [
        'Teams already committed to Articulate Storyline, producing a steady volume of compliance, onboarding or capability training, and feeling the bottleneck between approved outline and built course.',
      ]},
      { h2: 'Status', body: [
        'In beta with an enterprise learning team at a Fortune 500 healthcare organisation. Available for design partnerships — we are deliberately taking a small number so the roadmap stays shaped by real use.',
      ]},
    ],
  },
  qura: {
    h1: 'QURA',
    tag: 'Agentic QA platform',
    lede: 'QA that tests what it did not write. QURA crawls the build, writes the checks, runs them, repairs what moved, and reports the handful of things that need a person.',
    intro: [
      'Most AI quality tooling has the same flaw: the model checking the work is the model that produced it. In software testing that lesson was learned painfully — the thing that built something is the worst judge of it.',
      'QURA is built as independent verification. It takes a URL, an application or a course package it had no hand in creating, and tests it the way an experienced QA engineer would.',
    ],
    sections: [
      { h2: 'What it does', list: [
        '**Crawls and maps** — discovers the structure, the flows and the interactive elements.',
        '**Writes the cases** — generates coverage from what it finds, not from a template.',
        '**Runs and self-heals** — when a selector moves between builds, it repairs itself instead of failing.',
        '**Reports what matters** — findings separated into what is objectively broken and what needs judgement.',
      ]},
      { h2: 'Where it is sharpest', body: [
        'Accessibility conformance, where "alt text is present" is not the same as "alt text is useful", and where somebody eventually has to sign a conformance statement.',
        'eLearning content, where custom interactions, narration and assessments sit outside what standard web tooling handles.',
      ]},
      { h2: 'Status', body: [
        'In use on client work and available for design partnerships. Screen-reader output testing is on the roadmap, not built — we say so rather than let a demo imply otherwise.',
      ]},
    ],
  },
};
