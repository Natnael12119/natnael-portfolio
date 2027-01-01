import type { ProjectItem, ProjectScope } from '../data/portfolio';

export type ProjectFilter = 'all' | ProjectScope;

/**
 * Filter projects by ownership scope.
 */
export function filterProjects(
  projects: readonly ProjectItem[],
  filter: ProjectFilter,
): ProjectItem[] {
  if (filter === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.scope === filter);
}

/**
 * Count projects matching each scope tab.
 */
export function getProjectCounts(projects: readonly ProjectItem[]): Record<ProjectFilter, number> {
  return projects.reduce<Record<ProjectFilter, number>>(
    (acc, project) => {
      acc.all += 1;
      acc[project.scope] += 1;
      return acc;
    },
    { all: 0, independent: 0, contributed: 0 },
  );
}

/**
 * Build a safe mailto URI with optional subject line.
 */
export function buildMailtoHref(email: string, subject?: string): string {
  const cleanEmail = email.trim();
  if (!subject) {
    return `mailto:${cleanEmail}`;
  }
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Return the copyright year string dynamically.
 */
export function getCopyrightYear(date: Date = new Date()): number {
  return date.getFullYear();
}

/**
 * Determine which section is currently active based on scroll position.
 */
export function resolveActiveSection(
  sectionOffsets: readonly { id: string; top: number }[],
  scrollY: number,
  offsetThreshold = 180,
): string {
  if (sectionOffsets.length === 0) {
    return '';
  }

  const probe = scrollY + offsetThreshold;
  let active = sectionOffsets[0].id;

  for (const section of sectionOffsets) {
    if (section.top <= probe) {
      active = section.id;
    } else {
      break;
    }
  }

  return active;
}

/**
 * Check whether an external URL uses http or https.
 */
export function isValidWebUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Extract a clean display host (e.g. "dealer.midako.et") from a URL.
 */
export function formatDisplayHost(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.host;
  } catch {
    return url;
  }
}
