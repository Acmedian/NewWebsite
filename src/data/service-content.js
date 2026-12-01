/* Long-form content per service page.
   One entry per slug. Anything without an entry falls back to a short
   template built from the service's name — so the site never ships a
   broken page while the copy is still being written. */

import { batch1 } from './service-content-batch1.js';
import { batch2 } from './service-content-batch2.js';

const accessibility = {
  'accessibility-testing': {
    h1: 'Accessibility testing',
    lede:
      'We test digital products against WCAG with assistive technology, on real devices, and give you a report your developers can act on and your legal team can rely on.',
    intro: [
      'Accessibility is the one area of quality with a legal deadline attached to it. In the United States, ADA claims over inaccessible websites run into the thousands each year. In the European Union, the European Accessibility Act applies from June 2025. Procurement teams in government and in large enterprises increasingly ask for conformance evidence before they sign.',
      'Most teams discover this late. An automated scanner is run, it reports a handful of colour-contrast failures, those get fixed, and everyone assumes the product is compliant. It usually is not. Automated tooling catches roughly a third of the WCAG success criteria. The rest — focus order, meaningful alternative text, error identification, whether a screen reader user can actually complete the task — needs a person.',
    ],
    sections: [
      {
        h2: 'What we test',
        body: [
          'We work to WCAG 2.1 and 2.2 at Level AA, which is the level referenced by most regulations and procurement standards. Testing covers four areas, and we report findings against the specific success criterion each one fails.',
        ],
        list: [
          '**Perceivable** — text alternatives, captions, contrast, text resizing, content that reflows at 320 px without horizontal scrolling.',
          '**Operable** — complete keyboard access, no traps, visible focus, enough time, no seizure-inducing motion, meaningful page titles and link text.',
          '**Understandable** — language declared, predictable navigation, inputs labelled, errors identified and described in text.',
          '**Robust** — valid markup, correct roles and states, status messages announced to assistive technology.',
        ],
      },
      {
        h2: 'How we test',
        body: [
          'Automated scanning first, because it is cheap and it clears the obvious. Then manual testing, which is where the real findings come from.',
        ],
        list: [
          'Screen reader passes with **JAWS and NVDA on Windows, VoiceOver on macOS and iOS, and TalkBack on Android** — the same product behaves differently under each.',
          'Keyboard-only navigation through every flow, including modals, menus, carousels and custom widgets.',
          'Zoom to 200% and 400%, and dynamic text sizing on mobile.',
          'Colour contrast measured, not eyeballed, including text over images and in disabled states.',
          'Forms tested the way a user meets them: with mistakes, with autofill, with the keyboard only.',
        ],
      },
      {
        h2: 'What you get',
        body: [
          'A report, not a dump. Every finding carries the WCAG success criterion it breaches, the severity, where it occurs, what a user experiences, and a concrete recommendation. Developers can work from it directly.',
          'We also give you a prioritised fix order. Not everything is equally urgent, and a list of 300 undifferentiated issues gets ignored. The findings that block a user from completing a task come first.',
        ],
        list: [
          'Detailed findings report, mapped to WCAG 2.2 AA',
          'Severity and recommended fix order',
          'Screen reader session notes for the critical flows',
          'Re-test after remediation, to confirm the fixes hold',
        ],
      },
      {
        h2: 'Where we have done this',
        body: [
          'Our longest-running accessibility engagement is with a Fortune 500 pharmaceutical client, testing Articulate Storyline eLearning content across Windows, macOS, iOS and Android. eLearning is unusually demanding: custom interactions, audio narration, drag-and-drop assessments and timed content all sit outside what standard web tooling handles.',
          'That work also sits behind QURA, our agentic QA platform, which automates the repetitive parts of course checking so our people spend their time on the judgement calls.',
        ],
      },
      {
        h2: 'What we do not claim',
        body: [
          'We do not currently produce VPAT or ACR documents, and we hold no accessibility certifications as a company. If a formal conformance statement is what you need for procurement, say so early and we will tell you honestly whether we are the right partner or whether you need an accredited auditor alongside us.',
          'We would rather lose the work than have you discover that in month three.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I know if my website is ADA compliant?',
        a: 'There is no certificate that makes a site ADA compliant. In practice, compliance means conforming to WCAG 2.1 or 2.2 at Level AA and being able to evidence it. An audit tells you where you stand; remediation closes the gaps; a re-test confirms it. Automated scans alone are not evidence, because they only cover about a third of the criteria.',
      },
      {
        q: 'Can automated testing replace manual testing?',
        a: 'No. Automated tooling reliably catches missing alternative text, contrast failures and some markup problems. It cannot judge whether alternative text is meaningful, whether focus order makes sense, or whether a screen reader user can complete a purchase. Both are needed — automation for breadth, people for depth.',
      },
      {
        q: 'What is a11y testing?',
        a: 'A11y is shorthand for accessibility — the letter a, eleven letters, the letter y. A11y testing is the practice of checking that a product works for people using assistive technology such as screen readers, magnification, switch devices or voice control.',
      },
      {
        q: 'How long does an accessibility audit take?',
        a: 'For a typical web application of 15 to 20 key screens, a first audit runs about two weeks: a few days of automated scanning and triage, a week of manual and assistive-technology testing, and a few days to write the report. Larger products and multi-platform mobile apps take longer.',
      },
      {
        q: 'Do you test mobile apps as well as websites?',
        a: 'Yes. We test iOS with VoiceOver and Android with TalkBack, including dynamic text sizing, and we test eLearning content packaged for delivery through an LMS.',
      },
    ],
    related: ['automation-testing', 'functional-testing', 'localization-testing'],
  },
};

export const serviceContent = { ...accessibility, ...batch1, ...batch2 };

export function fallbackContent(service) {
  return {
    h1: service.name,
    lede: service.short,
    intro: [
      `${service.name} at Acmedian is delivered by engineers who have shipped software, not by a checklist. We scope the work against what you are actually trying to release, run it, and report findings you can act on.`,
    ],
    sections: [
      {
        h2: 'How we work',
        body: [
          'Every engagement starts the same way: we understand what you are building, agree what "done" looks like, and set the reporting cadence before any work begins. You get a named lead who stays with the engagement.',
        ],
      },
    ],
    faqs: [],
    related: [],
    draft: true,
  };
}
