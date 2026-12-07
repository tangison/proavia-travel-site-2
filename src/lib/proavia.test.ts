import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXPERIENCE_FAQS,
  PROAVIA_CONTACT,
  SERVICE_DIVISIONS,
  SERVICE_SUBPAGES,
  TOURS,
} from '../data/proaviaData';
import { buildInquiryDispatch } from './inquiryDispatch';
import {
  buildPlannerSummary,
  calculateEstimatedPerPerson,
  getRecommendedTours,
} from './planner';

test('Etosha National Park safari tour is present and under wildlife category', () => {
  const etosha = TOURS.find((t) => t.slug === 'etosha-safari');
  assert.ok(etosha, 'Expected etosha-safari tour in TOURS');
  assert.equal(etosha.category, 'wildlife');
  assert.equal(etosha.route, '/services/tours/etosha-safari/');
  assert.ok(etosha.startingPriceUsd > 0);
});

test('Wildlife planner interest prioritizes Etosha National Park safari', () => {
  const recs = getRecommendedTours(['wildlife'], '4 to 7 days');
  assert.equal(recs.length, 3);
  assert.equal(recs[0].id, 'etosha-safari');
  assert.equal(calculateEstimatedPerPerson(recs), recs.reduce((s, t) => s + t.startingPriceUsd, 0));
});

test('VIP, Staff & Corporate subpage explicitly covers VIPs and staff nationwide', () => {
  const corp = SERVICE_SUBPAGES['/services/corporate/'];
  assert.ok(corp, 'Expected /services/corporate/ subpage');
  const combined = `${corp.title} ${corp.subtitle} ${corp.bullets.join(' ')}`.toLowerCase();
  assert.ok(combined.includes('vip'));
  assert.ok(combined.includes('staff'));
  assert.ok(combined.includes('nationwide') || combined.includes('14 regions'));
});

test('Nationwide Namibia operations cover all 14 regions without Walvis-only restriction', () => {
  assert.match(PROAVIA_CONTACT.secondaryHub, /14 regions/i);
  const whereFaq = EXPERIENCE_FAQS.find((f) => /where does proavia operate/i.test(f.q));
  assert.ok(whereFaq);
  assert.match(whereFaq.a, /14 regions/i);
  assert.match(whereFaq.a, /Etosha/i);
  assert.ok(SERVICE_DIVISIONS.length === 5);
});

test('Airport cargo handling is a separate service division with its own subpage', () => {
  const division = SERVICE_DIVISIONS.find((d) => d.id === 'service-cargo');
  assert.ok(division, 'Expected service-cargo division in SERVICE_DIVISIONS');
  assert.equal(division.route, '/services/cargo-handling/');
  assert.match(division.title, /cargo handling/i);
  const subpage = SERVICE_SUBPAGES['/services/cargo-handling/'];
  assert.ok(subpage, 'Expected /services/cargo-handling/ subpage');
  const combined = `${subpage.title} ${subpage.subtitle} ${subpage.bullets.join(' ')}`.toLowerCase();
  assert.ok(combined.includes('cargo'));
  assert.ok(combined.includes('pallet'));
  assert.ok(combined.includes('walvis bay') || combined.includes('windhoek'));
  assert.ok(subpage.heroImage.startsWith('/proavia-media/'));
});

test('Planner summary and inquiry dispatch build valid WhatsApp and email targets', () => {
  const recs = getRecommendedTours(['wildlife', 'desert'], '8+ days');
  const summary = buildPlannerSummary(
    {
      arrangements: ['tours', 'corporate'],
      interests: ['wildlife', 'desert'],
      tripLength: '8+ days',
      travellers: 4,
      arrivalDate: '2026-08-15',
    },
    recs
  );
  assert.match(summary, /VIP, staff & corporate travel/);
  const dispatch = buildInquiryDispatch({
    reference: 'PA-123456',
    name: 'Test Guest',
    email: 'guest@example.com',
    topic: 'VIP & Staff Shuttle',
    travellers: 4,
    notes: summary,
  });
  assert.ok(dispatch.whatsappUrl.startsWith(PROAVIA_CONTACT.whatsappHref));
  assert.ok(dispatch.mailtoUrl.startsWith(`mailto:${PROAVIA_CONTACT.email}`));
});
