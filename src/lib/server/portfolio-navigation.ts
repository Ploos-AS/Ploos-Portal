import type { Session } from './session';

export const portfolioLinks = [
  { path: '/internal/portfolio', nb: 'Portefølje', en: 'Portfolio' },
  ...[
    ['repositories', 'Prosjekter', 'Repositories'],
    ['strategic', 'Strategi', 'Strategic portfolio'],
    ['graph', 'Avhengigheter', 'Dependency graph'],
    ['infrastructure', 'Infrastruktur', 'Infrastructure'],
    ['risk', 'Risiko', 'Risk & blockers'],
    ['planning', 'Utviklingsplan', 'Development planning'],
    ['reports', 'Private rapporter', 'Private reports']
  ].map(([slug, nb, en]) => ({ path: '/internal/portfolio/' + slug, nb, en }))
];

export type PortfolioPermissionCheck = (session: Session, organization: string, permission: string) => Promise<boolean>;

export async function portfolioNavigation(session: Session | null, organization?: string, check?: PortfolioPermissionCheck) {
  if (!session || !organization || !check || !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now()) return [];
  try {
    return await check(session, organization, 'portfolio:read') === true ? portfolioLinks : [];
  } catch {
    return [];
  }
}
