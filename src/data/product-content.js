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

  /* ---- AcmeSecure: the suite, not a sibling product ----
     Aegis and Resilience are its two platforms. Copy below follows
     acmesecure.in, which is the public source of truth for both. */
  acmesecure: {
    h1: 'AcmeSecure',
    tag: 'Security and wellbeing suite',
    lede:
      'Two platforms under one roof. Resilience assesses workforce wellbeing; Aegis enforces mobile security policy. Both are built for enterprise and government scale.',
    intro: [
      'In a regulated organisation the same office usually carries two unrelated worries: whether the people are coping, and whether the phones in their pockets are a liability. Neither is served well by a survey tool bolted onto a spreadsheet, or by a device policy that exists on paper and is checked once a year.',
      'AcmeSecure is the pair of platforms we built for those two problems, each usable on its own. They share an approach rather than a codebase: assess the real position, sort what you find by severity, then act on it.',
    ],
    sections: [
      { h2: 'The two platforms', list: [
        '**<a href="/products/resilience">Resilience</a>** — survey-based wellbeing and risk assessment across mental, physical, stress and financial dimensions, with findings categorised and aggregated for programme planning.',
        '**<a href="/products/aegis">Aegis</a>** — automated enforcement of mobile security policy based on industry and government advisories, with centralised management and reporting.',
      ]},
      { h2: 'How the suite works', list: [
        '**Assess** — structured surveys and policy checks, rather than ad-hoc questionnaires and annual inspections.',
        '**Analyse** — findings sorted by severity and turned into something a decision-maker can act on.',
        '**Act** — targeted interventions on the wellbeing side, enforced policy on the security side.',
      ]},
      { h2: 'Who it is built for', body: [
        'Large enterprises and government programmes, particularly in regulated and high-security sectors: IT and ITES, government and PSUs, BFSI, and education.',
        'Both platforms are deployed in a Government of India department covering twelve thousand personnel.',
      ]},
      { h2: 'Status', list: [
        'Deployed, with its own site at **<a href="https://acmesecure.in/" target="_blank" rel="noopener">acmesecure.in</a>**, where you can request a demo of either platform.',
      ]},
    ],
  },

  aegis: {
    h1: 'Aegis',
    tag: 'Mobile security enforcement',
    lede:
      'Automated enforcement of mobile security policy, based on industry and government advisories, with centralised management and reporting across the fleet.',
    intro: [
      'A smartphone carries personal, financial and operational data, and it is the least defended thing an organisation issues. It is exposed to malware, phishing, fraud, scam calls and whatever application its user installed last night.',
      'Most answers to this detect and report. Aegis is built to prevent and enforce: policies are defined centrally from published advisories, applied to devices, and reported on, so the security position is a current fact rather than the result of the last inspection.',
    ],
    sections: [
      { h2: 'What it does', list: [
        '**Restricted app management** — restricted applications defined centrally from industry and government advisories, then detected on devices automatically.',
        '**Website policy enforcement** — restricted sites and domains managed centrally, which is most of the protection against phishing and web fraud.',
        '**Spam and scam call detection** — flags the indicators of phone-based fraud and social engineering.',
        '**Operating system policies** — configuration requirements defined and enforced, so a device either meets the standard or shows up as not meeting it.',
        '**Administrative reporting** — dashboards with historical analysis, so trends are visible rather than inferred.',
      ]},
      { h2: 'Privacy is part of the design, not a disclaimer', body: [
        'Enforcement runs through managed device connections where that is permitted. The point is to give the organisation its security position without handing it a window into an individual’s private use of their own phone, and the platform is built with user privacy, data integrity and confidentiality treated as requirements rather than as things to mention afterwards.',
      ]},
      { h2: 'At department scale', list: [
        'Deployed in a Government of India department covering **12,000 personnel**. On the first scan 45 percent of devices were flagged; after remediation and rescan they came back clean. The full account is in **<a href="/work/device-compliance">Device compliance across 12,000 personnel</a>**.',
      ]},
      { h2: 'Status', list: [
        'Deployed. Part of the AcmeSecure suite — request a demo at **<a href="https://acmesecure.in/products/aegis" target="_blank" rel="noopener">acmesecure.in</a>**.',
      ]},
    ],
  },

  resilience: {
    h1: 'Resilience',
    tag: 'Workforce wellbeing assessment',
    lede:
      'Survey-based wellbeing and risk assessment across mental, physical, stress and financial dimensions, with responses categorised by severity and reported in aggregate.',
    intro: [
      'Most organisations support wellbeing reactively: help exists, and it engages once somebody asks for it. That is later than anyone wants, and it produces no organisational picture at all — you learn about the people who spoke up, and nothing about everyone else.',
      'Resilience makes the assessment structured and periodic instead. People complete the same survey on a cycle, responses are categorised by severity, and the organisation gets a trend it can plan a programme around rather than a stack of individual disclosures.',
    ],
    sections: [
      { h2: 'What it assesses', list: [
        '**Mental wellbeing** — structured surveys with responses categorised by severity for appropriate follow-up.',
        '**Physical wellbeing** — health awareness and lifestyle factors, aimed at programme design rather than diagnosis.',
        '**Stress levels** — workplace and personal stress indicators, which is where organisational patterns usually show first.',
        '**Financial wellbeing** — the financial pressures that shape how someone is coping at work.',
      ]},
      { h2: 'How findings are handled', list: [
        '**Severity, not scores** — every response lands in one of three bands: Severe, Moderate or Mild.',
        '**Aggregated, not exposed** — the organisation sees trends across the workforce, not individuals.',
        '**Professional, not medical** — this is structured assessment for programme planning. It does not diagnose anybody, and it is not a substitute for clinical care.',
        '**Routed early** — where responses cross agreed thresholds, the platform raises it with designated health professionals rather than leaving it in a report.',
      ]},
      { h2: 'At department scale', list: [
        'Deployed in a Government of India department covering **12,000 personnel**, with more than 4,000 assessed per cycle. Across the first four quarters, more than 80 percent of the personnel who had registered elevated stress returned to normal levels. The full account is in **<a href="/work/wellbeing-platform">Wellbeing assessment at department scale</a>**.',
      ]},
      { h2: 'Status', list: [
        'Deployed. Part of the AcmeSecure suite — request a demo at **<a href="https://acmesecure.in/products/resilience" target="_blank" rel="noopener">acmesecure.in</a>**.',
      ]},
    ],
  },

  recruitai: {
    h1: 'RecruitAI',
    tag: 'Semantic JD-to-CV matching',
    lede:
      'Parses CVs into structured candidate records and matches them against a job description by meaning rather than by keyword, so the right person is not missed for using the wrong word.',
    intro: [
      'Keyword search over a CV database fails in a specific way: a candidate who writes "Selenium WebDriver" does not match a brief that asks for "test automation", and a recruiter with a few hundred CVs and a deadline never finds them. The CV was in the database the whole time.',
      'RecruitAI reads each CV, extracts what is actually in it, and matches against a job description on meaning. We built it for our own staffing desk, which is also where it is used.',
    ],
    sections: [
      { h2: 'What it does', list: [
        '**Parses on upload** — name, contact details, location, current title, years of experience, education, skills and a written summary, pulled from the CV as submitted.',
        '**Collects CVs from the inbox** — connect an authorised mailbox and RecruitAI takes the CV attachments out of it, files them to a connected Google Drive folder, and adds each candidate to the database, where they appear on the dashboard. The CVs that arrive by email stop being a backlog.',
        '**Imports in bulk** — one file, a batch, or a whole Drive folder, rather than one re-typed record at a time.',
        '**Matches against a brief** — paste the job description and the platform scores the existing pool against it.',
        '**Searches beyond your own database** — the same brief can be run against online sources, for the roles where the right person was never in your pool to begin with.',
        '**Filters the way a recruiter thinks** — by skill, years of experience, notice period and location.',
        '**Keeps the pipeline** — candidate status tracking and shortlists, so a search is a starting point rather than a one-off.',
      ]},
      { h2: 'As a replacement for an ATS', body: [
        'Most applicant tracking systems are systems of record: they store what you put into them and charge per seat for the privilege. The work a recruiter actually does \u2014 reading a brief, finding who fits, chasing the CVs that arrived by email \u2014 happens outside the ATS and gets typed back in afterwards.',
        'RecruitAI is built the other way round. The collection, the parsing and the matching are the product, and the record keeping falls out of them. For a staffing firm or a sourcing vendor, it is meant to be the thing the desk works in, not the thing the desk updates.',
      ]},
      { h2: 'Why it exists', body: [
        'Our own staffing business runs on answering a client brief quickly and accurately. A slow answer loses the role to somebody else; a wrong answer costs more than that. We built RecruitAI because the commercial products we tried either priced per seat in a way that does not suit a working desk, or matched on keywords and called it AI.',
      ]},
      { h2: 'Status', body: [
        'In use internally every day, on live client requirements. We intend to offer it to staffing firms and sourcing vendors as a subscription product, and we are glad to talk to organisations who want to use it early \u2014 ask for a walkthrough and you will be shown the working system rather than a deck.',
      ]},
    ],
  },

  dastavez: {
    h1: 'Dastavez',
    tag: 'Multilingual document intelligence',
    lede:
      'Optical character recognition and retrieval across document archives in Hindi and English, with voice input, so the answer in a scanned file can actually be found.',
    intro: [
      'A government document archive is usually searchable in name only. The files are scans, the text inside them is a picture of text, and the language is often not the one the search box was built for. The information is held but not reachable, which is the same as not having it.',
      'Dastavez reads those documents, including Hindi, and makes them answerable in the language the person asking actually uses.',
    ],
    sections: [
      { h2: 'What it does', list: [
        '**Hindi and English OCR** — turns scanned pages into text that can be searched, not just stored.',
        '**Retrieval-augmented answers** — ask a question and get an answer drawn from the documents, with the source, rather than a list of filenames to open one by one.',
        '**Multilingual by design** — ask in one language about documents written in another.',
        '**Voice input** — dictate the question instead of typing it, which matters for Hindi far more than it does for English.',
      ]},
      { h2: 'Who it is for', body: [
        'Departments and institutions sitting on a large archive of scanned records, where the people who need an answer are not the people who filed the document, and where Hindi is a working language rather than an afterthought.',
      ]},
      { h2: 'Status', body: [
        'Deployed with a government department, running on Azure. We do not name the department here, but we can talk about the deployment directly.',
      ]},
    ],
  },

  'invoicing-portal': {
    h1: 'Invoicing Portal',
    tag: 'GST-compliant billing and reconciliation',
    lede:
      'Raises monthly consultant invoices, applies the leave and billable-day arithmetic, and produces a GST-ready export that imports without a single manual column mapping.',
    intro: [
      'Monthly consultant billing is arithmetic plus compliance. The arithmetic is working days, paid leave, unpaid leave, working weekends and the billable days that fall out of them. The compliance is a dozen fields that have to be exactly right — place of supply, GST treatment, tax rate, HSN code, payment terms — on every line of every invoice.',
      'Done by hand across a bench of consultants it takes a day and produces errors that surface a month later as a rejected invoice. The portal does the arithmetic and fills the compliance fields the same way every time.',
    ],
    sections: [
      { h2: 'What it does', list: [
        '**Invoices from a sheet and a template** — upload the month\u2019s sheet, pick the template, and the invoices come out of it. The repetitive part is the part that is automated.',
        '**Leave and billable-day logic** — working days, paid leave, unpaid leave and working weekends resolved into billable days, with the breakdown written onto the invoice line.',
        '**GST fields, correct by construction** — place of supply, GST treatment, tax rate, HSN code and payment terms set per invoice rather than typed per invoice.',
        '**Domestic and export invoicing** — Indian GST invoices and international invoices both raised from the same place.',
        '**A history that answers the real question** — what has been raised, what has been paid, what has not, and what is due when.',
        '**One-step accounting export** — a CSV that imports with every column auto-mapped and nothing to select by hand.',
      ]},
      { h2: 'Why it exists', body: [
        'We built it for our own staffing business, where a bench of consultants means a batch of invoices every month, each with the same compliance fields and different numbers. It is unglamorous software that removes a recurring day of work and a recurring category of mistake.',
      ]},
      { h2: 'Status', body: [
        'In use internally for monthly consultant billing, domestic and international. Payment reminders and sending invoices out from the portal itself are the next things we want to build; they are not there yet.',
      ]},
    ],
  },

  tenderforge: {
    h1: 'TenderForge',
    tag: 'Tender drafting for departments',
    lede:
      'Drafts the tender a department is about to float, from a template matched to the size of the project rather than the last tender somebody happened to copy.',
    intro: [
      'A tender is a document with a standard shape, and a department floats a lot of them. The shape is not the same for every project: a short piece of work and a multi-year programme need different documents, and reusing the wrong one produces either a tender nobody can answer properly or a hundred pages of process around a small job.',
      'TenderForge takes the project information and produces the draft from the right template for that scale. The department reviews and edits a draft rather than starting from a blank page or last year’s file.',
    ],
    sections: [
      { h2: 'What it does', list: [
        '**Takes the project information once** — the scope, the scale and the particulars, entered rather than assembled from memory.',
        '**Matches the template to the project** — a simple template for short projects, a fuller one for medium complexity, a fuller one again for large programmes.',
        '**Produces the draft** — the tender document, structured to the template, ready to be reviewed and edited rather than written.',
      ]},
      { h2: 'What we want to build next', body: [
        'Two things are intended and not yet built, and we would rather say so than let the list above imply them.',
        'The first is advice on what else to ask for: based on the project information provided, suggesting the further information a department should be seeking from participants, so gaps are closed before the tender goes out rather than during evaluation.',
        'The second is advice on complexity: where a department has framed a project at one level of complexity, suggesting how it could be structured differently, and what that would do to the complexity either way.',
      ]},
      { h2: 'Who it is for', body: [
        'Government departments and public sector undertakings that float tenders regularly, where the drafting is repetitive but the consequences of getting the shape wrong are not.',
      ]},
      { h2: 'Status', body: [
        'The template-based drafting is built. The two capabilities above are not.',
      ]},
    ],
  },

  'time-and-leave': {
    h1: 'Time and Leave',
    tag: 'Time tracking and leave management',
    lede:
      'One record for attendance and leave — balances, applications and approvals in the same place as the time they are reconciled against.',
    intro: [
      'Attendance and leave usually live in two places that disagree. The time record says somebody worked twenty-one days, the leave record says they took two days off, and the month has twenty-two working days in it. Somebody then spends an afternoon deciding which number to believe, usually the week the invoices are due.',
      'We built this as one record instead. Time and leave are the same question asked from two directions, so they belong in the same system.',
    ],
    sections: [
      { h2: 'What it does', list: [
        '**Time tracking** — attendance captured against the person and the period as it happens, not reconstructed at month end.',
        '**Leave balances** — current entitlement and what is left of it, per employee, visible to the employee.',
        '**Applications** — people apply for leave in the same place the balance lives.',
        '**Approvals** — a defined approval path, so a leave request has a state rather than a last known email.',
        '**One month-end position** — attendance and leave already reconciled, which is what billing and payroll both need.',
      ]},
      { h2: 'Who it is for', body: [
        'Organisations where attendance feeds an invoice as well as a payslip, and where leave is currently tracked somewhere other than time.',
      ]},
      { h2: 'Status', body: [
        'In use internally across the company as the single source of truth for time and leave.',
      ]},
    ],
  },

  'competency-meter': {
    h1: 'AI Competency Meter',
    tag: 'AI skills assessment across six stages',
    lede:
      'Measures AI capability across six stages, and scores a set of candidates against a job description so the person reading the CVs does not have to be the person who can read the JD.',
    intro: [
      'Two problems, one engine. Organisations committing budget to AI cannot say what their people can currently do with it, because self-assessment collapses into confidence. And a recruiter handed a technical brief and a stack of CVs is being asked to make a judgement the brief itself assumes they can already make.',
      'Both are the same task underneath: take a description of what is required, take evidence of what somebody has, and report the distance between them.',
    ],
    sections: [
      { h2: 'AI capability, across six stages', body: [
        'Assesses where an individual or a team has actually reached with AI and places them on a six-stage scale, so a person, a team and the organisation are all described in the same terms and the gap to where they need to be is a measured distance rather than an impression.',
      ]},
      { h2: 'Candidates, against a brief', body: [
        'Upload a job description and the CVs to be considered. The Competency Meter rates each candidate across a number of parameters and shows which of them fits the brief best, with the reasoning visible rather than a single opaque score.',
        'This is built for the recruiter who is not technical. Reading a QA automation brief and judging five CVs against it is a technical act, and asking somebody to do it without the background is how good candidates get passed over and weak ones get forwarded. The tool does the comparison; the recruiter keeps the decision.',
      ]},
      { h2: 'Who it is for', body: [
        'Talent acquisition teams screening against technical briefs, and organisations that want their AI capability measured before they spend on training it.',
      ]},
      { h2: 'Status', body: [
        'In build.',
      ]},
    ],
  },
};
