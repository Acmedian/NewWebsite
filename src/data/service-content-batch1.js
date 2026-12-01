/* Service pages, batch 1 — quality engineering.
   Same shape as the accessibility page: lede, intro, sections, faqs, related. */

export const batch1 = {
  'automation-testing': {
    h1: 'Automation testing',
    lede:
      'Playwright and Cypress suites that survive your releases, written by engineers who have had to maintain them afterwards.',
    intro: [
      'Most automation projects fail the same way. A suite gets built in a burst of enthusiasm, covers the happy paths, and then the application changes. Selectors break, tests go red, and within two sprints somebody comments out the failing ones "for now". Six months later nobody trusts the suite and the team is back to manual regression.',
      'That failure is not about tooling. It is about how the suite was designed, who owns it, and whether anyone budgeted for the maintenance it was always going to need.',
    ],
    sections: [
      {
        h2: 'How we build suites that last',
        list: [
          '**Page objects and stable locators** — we use roles, labels and test ids, never a CSS path that breaks when a div moves.',
          '**Independent tests** — each one sets up and tears down its own state, so a failure tells you about the feature, not about the test that ran before it.',
          '**Parallel by default** — a suite that takes 40 minutes gets skipped; one that takes 4 gets run on every pull request.',
          '**Failure output a developer can act on** — screenshot, trace, and the actual assertion, not just "expected true".',
        ],
      },
      {
        h2: 'What we automate, and what we do not',
        body: [
          'Regression paths that run every release are worth automating. Exploratory work, first-time feature validation and anything still changing weekly are not — you spend more maintaining the test than the test saves.',
          'We will tell you when automation is premature. Most products are not ready until there is a stable regression suite to automate in the first place.',
        ],
      },
      {
        h2: 'Tools',
        body: [
          'Playwright and Cypress for web, Appium for mobile, REST Assured and Postman for APIs. We work in your CI — GitHub Actions, Azure DevOps, Jenkins — and the suite lives in your repository, not ours.',
        ],
      },
      {
        h2: 'What you get',
        list: [
          'A suite in your repo, with a README anyone on your team can follow',
          'CI integration so it runs on every pull request',
          'A coverage map showing what is automated and what is deliberately not',
          'Handover sessions — the point is that your team can maintain it',
        ],
      },
    ],
    faqs: [
      { q: 'Playwright or Cypress — which should we use?', a: 'Playwright if you need multiple browsers, multiple tabs, or strong parallel execution. Cypress if your team already knows it and your app is a single-browser web app. The difference matters less than consistency, so if you already have a suite in one, we extend it rather than rewrite it.' },
      { q: 'How much of our regression can realistically be automated?', a: 'Typically 60 to 80 percent of regression paths. The last 20 percent is usually visual judgement, third-party flows and anything involving real payments or hardware — which is cheaper to keep manual than to automate badly.' },
      { q: 'Who owns the tests afterwards?', a: 'You do. The suite lives in your repository from day one, and we run handover sessions so your team can extend it. If you want us to keep maintaining it, that is a separate ongoing engagement, not a dependency we create by default.' },
      { q: 'How long before we see results?', a: 'A first meaningful suite covering critical paths takes two to four weeks depending on the application. You will see tests running in CI inside the first week.' },
    ],
    related: ['test-automation-framework', 'functional-testing', 'performance-testing'],
  },

  'test-automation-framework': {
    h1: 'Test automation frameworks',
    lede:
      'A framework is not a folder of tests. It is the structure that decides whether your suite is still running in a year.',
    intro: [
      'Teams usually come to us in one of two states. Either there is no framework and tests were written ad hoc by whoever had time, or there is a framework somebody built two years ago that nobody understands well enough to change.',
      'Both end at the same place: a suite that costs more to maintain than it returns. The fix is structure that matches how your team actually works, not the most elaborate architecture available.',
    ],
    sections: [
      {
        h2: 'What a framework has to settle',
        list: [
          '**Where test data comes from** — fixtures, factories, or a seeded environment, decided once rather than per test.',
          '**How environments are configured** — one place, not scattered across files.',
          '**What happens on failure** — retries where flakiness is genuinely external, hard failures everywhere else.',
          '**How reporting reaches people** — a dashboard nobody opens is not reporting.',
          '**Who adds the next test** — if only one person can, the framework has failed.',
        ],
      },
      {
        h2: 'Designed for your team, not for a conference talk',
        body: [
          'A framework your team cannot extend is worse than no framework. We write for the skill level that will maintain it — if your testers are strong in JavaScript but not TypeScript, we do not introduce generics they will have to fight.',
          'That is the same principle we apply to building with AI: generated fast, structured so humans can still read it, and handed over in parts people understand.',
        ],
      },
      {
        h2: 'Rescue work',
        body: [
          'We also take on existing frameworks. The first deliverable is an honest assessment: what is salvageable, what should be rewritten, and what the maintenance cost looks like either way. Sometimes the answer is to keep the suite and change how it is run.',
        ],
      },
    ],
    faqs: [
      { q: 'We already have a framework. Can you work with it?', a: 'Usually yes. We start with an assessment of structure, flakiness and maintenance cost, and tell you plainly whether extending it is cheaper than replacing it. We have no incentive to recommend a rewrite — it is more work for us and worse for you if it was not needed.' },
      { q: 'What makes a suite flaky?', a: 'Shared state between tests, hard waits instead of condition waits, selectors tied to layout, and environments that are not reset. Flakiness is a design problem, not an unavoidable cost, and it is the main reason teams stop trusting automation.' },
      { q: 'Do we need BDD and Cucumber?', a: 'Only if non-technical people genuinely write or read the scenarios. If they do not, Gherkin adds a translation layer with no reader, and your engineers maintain two artefacts instead of one.' },
    ],
    related: ['automation-testing', 'devops-transformation', 'functional-testing'],
  },

  'functional-testing': {
    h1: 'Functional testing',
    lede:
      'Manual testing where judgement beats a script — the defects an automated suite was never going to catch.',
    intro: [
      'Automation checks what you already thought of. Functional and exploratory testing is where someone with product sense uses the application the way a real user would, and finds the things nobody wrote a test for.',
      'It is also where most released defects actually come from. Not a broken login, but a workflow that technically passes and still makes no sense to the person doing it.',
    ],
    sections: [
      {
        h2: 'How we work',
        list: [
          '**Requirement-based coverage** — every acceptance criterion traced to a test case, so nothing is assumed.',
          '**Exploratory sessions** — timeboxed, charter-led, documented, so findings are reproducible rather than anecdotal.',
          '**Cross-platform verification** — a defect found on one surface is checked on the others before it goes back.',
          '**Defect reports a developer can use** — steps, environment, expected, actual, evidence. No "does not work".',
        ],
      },
      {
        h2: 'What we cover',
        body: [
          'Smoke and sanity on every build, full regression per release, integration between modules and third parties, user acceptance support, and the edge cases that come out of actually using the product — bad network, interrupted flows, stale sessions, awkward data.',
        ],
      },
      {
        h2: 'Reporting',
        body: [
          'Daily status during active cycles, a release readiness summary before each go-live, and a clear statement of what was not tested and why. That last part matters more than it sounds: a sign-off that hides gaps is worse than no sign-off.',
        ],
      },
    ],
    faqs: [
      { q: 'Is manual testing still worth paying for?', a: 'For anything with judgement in it, yes. Automation verifies known behaviour cheaply; people find unknown behaviour. Teams that drop manual testing entirely tend to ship products that pass every test and still frustrate users.' },
      { q: 'How do you decide what to test first?', a: 'By risk: what users do most, what breaks most, what costs most if it fails. We agree that list with you before a cycle starts, so priorities are explicit rather than assumed.' },
      { q: 'Can you work inside our Jira?', a: 'Yes — your Jira, your workflow, your definitions of done. We are also Jira administrators, so if your defect lifecycle needs fixing we can do that too.' },
    ],
    related: ['automation-testing', 'accessibility-testing', 'ott-testing'],
  },

  'performance-testing': {
    h1: 'Performance testing',
    lede:
      'Load, stress and soak testing that produces findings you can act on, not a graph showing the server got busy.',
    intro: [
      'Most performance reports answer the wrong question. They establish that response times rose under load, which everyone expected, and stop short of saying what to change.',
      'A useful performance engagement ends with a specific bottleneck, the evidence for it, and the order in which to fix things.',
    ],
    sections: [
      {
        h2: 'What we run',
        list: [
          '**Load testing** — expected peak traffic, sustained, to confirm the system holds.',
          '**Stress testing** — past the expected peak, to find where it breaks and how it behaves when it does.',
          '**Soak testing** — hours at moderate load, which is how memory leaks and connection exhaustion surface.',
          '**Spike testing** — sudden surges, for anything with a marketing campaign or a result-day pattern behind it.',
        ],
      },
      {
        h2: 'Realistic scenarios, or nothing',
        body: [
          'A test that hammers one endpoint tells you almost nothing. We model the actual mix — how many users browse versus check out, think time between actions, the ratio of reads to writes — because the bottleneck depends on the shape of the traffic, not its volume.',
          'Where production data is sensitive, we work from anonymised patterns rather than real records.',
        ],
      },
      {
        h2: 'What you get',
        list: [
          'Baseline numbers you can test future releases against',
          'The specific bottleneck, with evidence — database, application tier, network or third party',
          'Recommendations in priority order, with the expected gain from each',
          'Scripts you keep, so the test can be rerun before every major release',
        ],
      },
    ],
    faqs: [
      { q: 'What tools do you use?', a: 'JMeter and k6 for most work, Gatling where the scenario needs it. The tool matters far less than whether the scenario reflects real usage.' },
      { q: 'Can you test against production?', a: 'Rarely, and only with your explicit agreement and a window. A production-like environment with production-shaped data is safer and usually gives the same answer.' },
      { q: 'How much load should we test for?', a: 'Expected peak times two is a reasonable starting point, plus a stress run to find the actual ceiling. If you have no historical numbers, we help you estimate from business figures rather than guessing.' },
    ],
    related: ['automation-testing', 'devops-transformation', 'cybersecurity-testing'],
  },

  'localization-testing': {
    h1: 'Localization testing',
    lede:
      'Language, layout and locale, checked by people — because a translation that is technically correct can still be wrong in context.',
    intro: [
      'Machine translation has made the first draft cheap and the final mile harder to see. Strings come back grammatically fine and contextually wrong: a button labelled with a noun instead of a verb, a date in the wrong order, an honorific that is too familiar for the audience.',
      'Localization testing is what catches that, plus everything translation does to a layout that was designed in English.',
    ],
    sections: [
      {
        h2: 'What we check',
        list: [
          '**Linguistic accuracy in context** — not just the string, but the string in the screen it appears on.',
          '**Layout under expansion** — German and French run long, so buttons clip and labels wrap in ways nobody designed for.',
          '**Right-to-left rendering** — mirroring, alignment, and the icons that must not mirror.',
          '**Locale formats** — dates, numbers, currency, addresses, phone formats, name order, sorting.',
          '**Cultural fit** — colours, imagery, examples and anything that reads differently in another market.',
          '**Scripts and fonts** — Indic and CJK rendering, diacritics, text that is cut off by a fixed line height.',
        ],
      },
      {
        h2: 'Where this comes from',
        body: [
          'We do this work on eLearning content for a Fortune 500 client, where a mistranslated instruction in a compliance course is a real problem, not a cosmetic one. The same discipline applies to product interfaces.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you provide the translation as well?', a: 'We test it. For translation itself we work with your vendor or your in-country reviewers, because the people who can judge tone in a market usually live in it.' },
      { q: 'Which languages can you test?', a: 'We cover Indian languages directly, and work with native reviewers for European and East Asian markets. We will tell you when we need an external reviewer rather than guessing at a language we do not have.' },
      { q: 'Is pseudo-localization worth doing?', a: 'Yes, early. It catches hard-coded strings, layout breakage and concatenation bugs before any real translation is paid for.' },
    ],
    related: ['functional-testing', 'accessibility-testing', 'ui-ux-design'],
  },

  'ai-testing': {
    h1: 'AI testing',
    lede:
      'Evaluating model output, prompts and agent behaviour — testing systems that give a different answer every time you ask.',
    intro: [
      'Traditional testing assumes a deterministic system: given this input, expect exactly this output. AI features break that assumption. The same prompt returns different wording each run, and both answers may be acceptable — or both may be subtly wrong.',
      'So the question changes. Not "did it return the expected string", but "is this answer correct, grounded, safe and in the right voice" — and "how often is it not".',
    ],
    sections: [
      {
        h2: 'What we test',
        list: [
          '**Factual grounding** — does the answer follow from the retrieved source, or has the model filled a gap.',
          '**Consistency** — the same question asked many ways should not produce contradictory answers.',
          '**Instruction adherence** — tone, format, length and the boundaries you set.',
          '**Safety and refusal** — prompt injection, jailbreak attempts, and whether it declines what it should.',
          '**Retrieval quality** — for RAG systems, whether the right chunks come back before you judge the answer.',
          '**Agent behaviour** — does it take the correct action, stop when it should, and fail safely when a tool errors.',
        ],
      },
      {
        h2: 'How we score it',
        body: [
          'We build an evaluation set from real questions your users ask, not invented ones. Each case gets graded against criteria agreed with you — correct, grounded, complete, appropriate — scored by human reviewers and, where it is reliable, by a model used as a judge with its own accuracy checked against the humans.',
          'The output is a rate, not an anecdote: how often the system is right, where it fails, and whether a change made it better or merely different.',
        ],
      },
      {
        h2: 'Why we take this seriously',
        body: [
          'We build AI products ourselves — Veda writes learning content, QURA tests software. We know exactly how convincing a wrong answer looks, and we built QURA on the principle that the system checking the work should not be the system that produced it.',
        ],
      },
    ],
    faqs: [
      { q: 'How do you test something non-deterministic?', a: 'By measuring rates rather than asserting single outputs. Run the evaluation set repeatedly, score each response against agreed criteria, and track the pass rate across versions. A regression shows up as a falling rate.' },
      { q: 'Can a model grade another model?', a: 'For some criteria, yes — and it scales. But the judge needs validating against human scores first, and it should not be the same model that generated the answer. We check the judge before we trust it.' },
      { q: 'What about prompt injection?', a: 'We test it deliberately: instructions hidden in retrieved documents, user input designed to override the system prompt, and attempts to make an agent call tools it should not. For anything handling real data, this matters more than output quality.' },
    ],
    related: ['automation-testing', 'cybersecurity-testing', 'functional-testing'],
  },

  'cybersecurity-testing': {
    h1: 'Cybersecurity testing',
    lede:
      'Vulnerability assessment and secure-code review, scoped to what your application actually exposes.',
    intro: [
      'Security testing covers a wide range, from an automated scan to a full red-team exercise. Most products need something in the middle: a thorough assessment of the application and its exposed surface, by people who understand how it is built.',
      'We are straight about scope. We do vulnerability assessment, secure-code review and application-level penetration testing. We are not a certified assessor and we do not issue compliance certificates — if you need that, you need an accredited firm, and we will say so early.',
    ],
    sections: [
      {
        h2: 'What we assess',
        list: [
          '**OWASP Top 10** — injection, broken authentication, access control failures, misconfiguration, and the rest.',
          '**Authentication and session handling** — token lifetimes, rotation, fixation, password reset flows.',
          '**Authorisation** — the one most often broken: can user A reach user B\'s records by changing an id.',
          '**API surface** — undocumented endpoints, verbose errors, missing rate limits.',
          '**Dependencies** — known vulnerabilities in what you have pulled in, and whether they are reachable in your code.',
          '**Secrets** — keys in repositories, in client bundles, in logs.',
        ],
      },
      {
        h2: 'Reporting',
        body: [
          'Every finding carries a severity, reproduction steps, evidence, and a specific remediation — not a link to a generic guide. Findings are ordered by exploitability and impact, so the first fix is the one that matters.',
          'We retest after remediation and confirm what is actually closed.',
        ],
      },
    ],
    faqs: [
      { q: 'Is this a penetration test?', a: 'We do application-level penetration testing within an agreed scope. We do not do physical, social engineering or full red-team exercises, and we do not issue certifications. If a compliance certificate is what you need, an accredited assessor has to do it.' },
      { q: 'Can you test without source code?', a: 'Yes, black-box against a running environment. But with source access we find more, faster, and cheaper for you — authorisation flaws in particular are far easier to spot in code.' },
      { q: 'How often should this run?', a: 'Annually at minimum, and after any significant architectural change — new authentication, a new integration, a major framework upgrade.' },
    ],
    related: ['ai-testing', 'performance-testing', 'devops-transformation'],
  },

  'ott-testing': {
    h1: 'OTT testing',
    lede:
      'Streaming, playback and device matrix coverage, tested on real hardware rather than emulators.',
    intro: [
      'Streaming breaks in ways other applications do not. Playback stutters on one device model and not another, subtitles drift out of sync after an ad break, DRM fails on a specific firmware version, and resume-from-where-you-left-off quietly loses its place.',
      'None of that reproduces reliably in an emulator, which is why device coverage decides how much a streaming test engagement is worth.',
    ],
    sections: [
      {
        h2: 'What we test',
        list: [
          '**Playback** — start time, buffering, seek accuracy, adaptive bitrate switching as network quality changes.',
          '**Ad insertion** — pre, mid and post-roll, and whether playback recovers cleanly afterwards.',
          '**DRM and entitlement** — licence acquisition, concurrent stream limits, offline downloads and expiry.',
          '**Subtitles and audio tracks** — synchronisation, switching, positioning, multiple languages.',
          '**Continuity** — watch history, resume across devices, profiles and parental controls.',
          '**Network conditions** — throttled, lossy and interrupted connections, which is how most real viewing happens.',
        ],
      },
      {
        h2: 'Devices',
        body: [
          'Smart TVs, set-top boxes, streaming sticks, phones, tablets and browsers. We agree a device matrix with you based on your actual audience analytics rather than testing everything badly — the top ten devices usually cover most of the viewing.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you have a device lab?', a: 'We work with a client-agreed device matrix and source the hardware for it, and use cloud device farms where real hardware is not justified. We will tell you which devices genuinely need to be physical.' },
      { q: 'Can playback quality be automated?', a: 'Partly. Start time, bitrate switching and error rates automate well. Judgements about whether playback looked acceptable still need a person watching it.' },
      { q: 'What about accessibility in streaming?', a: 'Caption rendering, audio description and remote-control navigation are all testable, and increasingly required. We cover them under accessibility testing.' },
    ],
    related: ['functional-testing', 'performance-testing', 'accessibility-testing'],
  },
};
