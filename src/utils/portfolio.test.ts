import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  EXPERIENCE,
  SKILL_GROUPS,
  EDUCATION,
  SITE_PROFILE,
  TOOLS_WORKFLOW,
} from '../data/portfolio';
import {
  filterProjects,
  getProjectCounts,
  buildMailtoHref,
  getCopyrightYear,
  resolveActiveSection,
  isValidWebUrl,
  formatDisplayHost,
} from './portfolio';
import { CV_PDF_BASE64, CV_PDF_SIZE } from '../data/cvFallback';
import { decodeBase64ToBytes, hasPdfHeader } from './downloadCv';

test('filterProjects filters accurately by scope', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 3);

  const independent = filterProjects(PROJECTS, 'independent');
  assert.deepEqual(
    independent.map((p) => p.id),
    ['midako', 'debal'],
  );

  const contributed = filterProjects(PROJECTS, 'contributed');
  assert.deepEqual(
    contributed.map((p) => p.id),
    ['temari'],
  );
});

test('getProjectCounts matches actual project scopes', () => {
  assert.deepEqual(getProjectCounts(PROJECTS), {
    all: 3,
    independent: 2,
    contributed: 1,
  });
});

test('portfolio data does not expose private phone number', () => {
  const serialized = JSON.stringify({
    SITE_PROFILE,
    PROJECTS,
    EXPERIENCE,
    SKILL_GROUPS,
    TOOLS_WORKFLOW,
    EDUCATION,
  });
  assert.equal(serialized.includes('944'), false);
  assert.equal(serialized.includes('434 274'), false);
  assert.equal(serialized.includes('+251'), false);
});

test('all external links and project URLs are valid HTTP/HTTPS', () => {
  assert.equal(isValidWebUrl(SITE_PROFILE.linkedinUrl), true);
  assert.equal(isValidWebUrl(SITE_PROFILE.githubUrl), true);
  assert.equal(isValidWebUrl('javascript:alert(1)'), false);

  for (const project of PROJECTS) {
    assert.equal(isValidWebUrl(project.liveUrl), true, `Invalid URL for ${project.id}`);
    if (project.repoUrl) {
      assert.equal(isValidWebUrl(project.repoUrl), true);
    }
  }
});

test('project and experience identifiers are unique', () => {
  const projectIds = new Set(PROJECTS.map((p) => p.id));
  assert.equal(projectIds.size, PROJECTS.length);

  const expIds = new Set(EXPERIENCE.map((e) => e.id));
  assert.equal(expIds.size, EXPERIENCE.length);
});

test('buildMailtoHref formats clean mailto URIs', () => {
  assert.equal(
    buildMailtoHref('tewodrosnatnael9@gmail.com'),
    'mailto:tewodrosnatnael9@gmail.com',
  );
  assert.equal(
    buildMailtoHref('tewodrosnatnael9@gmail.com', 'Project Inquiry'),
    'mailto:tewodrosnatnael9@gmail.com?subject=Project%20Inquiry',
  );
});

test('formatDisplayHost strips protocol and trailing slash', () => {
  assert.equal(formatDisplayHost('https://dealer.midako.et/'), 'dealer.midako.et');
  assert.equal(formatDisplayHost('http://13.60.195.149/'), '13.60.195.149');
  assert.equal(formatDisplayHost('https://debter.app/'), 'debter.app');
});

test('resolveActiveSection selects the section at or above scroll probe', () => {
  const sections = [
    { id: 'about', top: 720 },
    { id: 'expertise', top: 1450 },
    { id: 'projects', top: 2250 },
    { id: 'experience', top: 3150 },
    { id: 'contact', top: 3900 },
  ];

  assert.equal(resolveActiveSection(sections, 0), 'about');
  assert.equal(resolveActiveSection(sections, 1320, 180), 'expertise');
  assert.equal(resolveActiveSection(sections, 2500, 180), 'projects');
  assert.equal(resolveActiveSection(sections, 4200, 180), 'contact');
  assert.equal(resolveActiveSection([], 500), '');
});

test('getCopyrightYear returns year from provided date', () => {
  assert.equal(getCopyrightYear(new Date('2027-06-15T00:00:00Z')), 2027);
});

test('hero profile includes both Amharic and English greetings and local portrait asset', () => {
  assert.equal(SITE_PROFILE.heroHeadingAmharic, 'ሰላም');
  assert.equal(SITE_PROFILE.heroHeadingEnglish, 'Hello');
  assert.ok(SITE_PROFILE.portraitImage.startsWith('/src/assets/images/'));
});

test('all projects reference local full-page platform screenshots', () => {
  for (const project of PROJECTS) {
    assert.ok(project.image && project.image.startsWith('/projects/'), `Missing screenshot for ${project.id}`);
  }
});

test('bundled CV fallback decodes to a valid PDF document with exact expected size', () => {
  const bytes = decodeBase64ToBytes(CV_PDF_BASE64);
  assert.equal(bytes.length, CV_PDF_SIZE);
  assert.equal(hasPdfHeader(bytes), true);
  assert.equal(hasPdfHeader(new Uint8Array([0x3c, 0x21, 0x44, 0x4f, 0x43])), false);
});
