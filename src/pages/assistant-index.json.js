import { allServices, products, staffingLinks, company, clients, stats } from '../data/site.js';
import { serviceContent } from '../data/service-content.js';
import { productContent } from '../data/product-content.js';
import { cases, nameOf } from '../data/work.js';
import { catalog, posts } from '../data/cms.js';

/* The assistant's knowledge base, generated at build time from the same data
   the pages are built from — so it can never drift from what the site says. */
export async function GET() {
  const docs = [];

  for (const s of allServices) {
    const c = serviceContent[s.slug];
    const body = c
      ? [c.lede, ...c.intro, ...c.sections.flatMap((x) => [x.h2, ...(x.body ?? []), ...(x.list ?? [])])].join(' ')
      : s.short;
    docs.push({
      id: `service-${s.slug}`,
      kind: 'Service',
      title: s.name,
      url: `/services/${s.slug}`,
      summary: c?.lede ?? s.short,
      body: `${s.name} ${s.group} ${body}`,
    });
    for (const f of c?.faqs ?? []) {
      docs.push({
        id: `faq-${s.slug}-${f.q.slice(0, 20)}`,
        kind: 'Answer',
        title: f.q,
        url: `/services/${s.slug}`,
        summary: f.a,
        body: `${f.q} ${f.a}`,
      });
    }
  }

  for (const p of [...products.flagship, ...products.rest]) {
    const c = productContent[p.slug];
    const body = c
      ? [c.lede, ...c.intro, ...c.sections.flatMap((x) => [x.h2, ...(x.body ?? []), ...(x.list ?? [])])].join(' ')
      : `${p.short} ${p.status ?? ''}`;
    docs.push({
      id: `product-${p.slug}`,
      kind: 'Product',
      title: p.name,
      url: `/products/${p.slug}`,
      summary: c?.lede ?? p.short,
      body: `${p.name} product ${body}`,
    });
  }

  for (const c of cases) {
    docs.push({
      id: `work-${c.slug}`,
      kind: 'Case study',
      title: c.title,
      url: `/work/${c.slug}`,
      summary: `${nameOf(c)} — ${c.lede}`,
      body: [nameOf(c), c.title, c.lede, ...c.sections.flatMap((s) => [s.h, ...s.p]), ...c.relevant].join(' '),
    });
  }

  for (const l of staffingLinks) {
    docs.push({ id: `staffing-${l.href}`, kind: 'Staffing', title: l.name, url: l.href, summary: l.short, body: `${l.name} ${l.short} staffing hiring recruitment candidate vendor` });
  }

  docs.push(
    {
      id: 'contact',
      kind: 'Contact',
      title: 'How to reach us',
      url: '/contact',
      summary: `Email ${company.email} or call ${company.phone}. Offices in ${company.offices.join(', ')}.`,
      body: `contact reach talk email phone call office address location get in touch ${company.email} ${company.phone} ${company.offices.join(' ')} ${company.office}`,
    },
    {
      id: 'staffing-how',
      kind: 'Staffing',
      title: 'How staff augmentation works',
      url: '/staffing',
      summary:
        'Engineers stay on our payroll and work dedicated to your team. Every candidate is pre-screened before a client sees a CV. Four steps: you describe the role, we pre-screen, you interview, they join.',
      body: 'staff augmentation staffing contractor hire engineer payroll pre-screen interview onboard rates roles seniority',
    },
    {
      id: 'packages',
      kind: 'Packages',
      title: 'Fixed-scope packages',
      url: '/packages',
      summary:
        'Fixed-scope, fixed-turnaround packages with a defined deliverable: ' +
        catalog.map((p) => `${p.title} (${p.turnaround})`).join('; ') +
        '. Each is also listed on our Upwork agency profile, so you can engage through Upwork contracts and escrow or directly with us.',
      body:
        'packages fixed scope fixed price upwork project catalog catalogue freelance escrow contract procurement quick engagement off the shelf ' +
        catalog.map((p) => `${p.title} ${p.blurb} ${(p.includes ?? []).join(' ')}`).join(' '),
    },
    {
      id: 'government',
      kind: 'Public sector',
      title: 'Government and public sector',
      url: '/government',
      summary:
        'We build for state government departments in India and operate a deployment with a Government of India department. GeM-registered seller with live service catalogues.',
      body: `government public sector tender rfp gem procurement empanelment cin gstin udyam msme ${company.cin} ${company.gstin}`,
    },
    {
      id: 'company',
      kind: 'About',
      title: 'About Acmedian',
      url: '/about',
      summary: `${company.legal}, delivering since ${company.founded}. ${stats.map((s) => `${s.to}${s.suffix ?? ''} ${s.label.toLowerCase()}`).join(', ')}.`,
      body: `about company who are you acmedian founded size team history ${company.legal} ${company.registered}`,
    },
    {
      id: 'clients',
      kind: 'Clients',
      title: 'Clients we have delivered for',
      url: '/work',
      summary: clients.map((c) => `${c.name} (${c.what})`).join(', ') + '. Several reached their end client through partner or agency contracts.',
      body: `clients customers references logos who do you work for ${clients.map((c) => `${c.name} ${c.what}`).join(' ')}`,
    },
    {
      id: 'pricing',
      kind: 'Commercials',
      title: 'How engagements are priced',
      url: '/contact',
      summary:
        'Engagements run as fixed scope with milestone payments, or as a monthly rate per engineer. We scope before we quote, so the number comes after a conversation about what you are shipping — not from a price list.',
      body: 'price pricing cost rate rates quote budget how much fee commercials milestone retainer monthly',
    },
  );

  for (const p of posts) {
    docs.push({
      id: `post-${p.slug}`,
      kind: 'Writing',
      title: p.title,
      url: `/blog/${p.slug}`,
      summary: p.summary,
      body: `${p.topics.join(' ')} ${p.html.replace(/<[^>]+>/g, ' ')}`,
    });
  }


  return new Response(JSON.stringify({ docs }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
