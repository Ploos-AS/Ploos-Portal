import type { Session } from './session';
import type { PortfolioPermissionCheck } from './portfolio-navigation';

export const sections = ['summary','repositories','strategic','graph','infrastructure','risk','planning'] as const;
export type Section = typeof sections[number];
export type PortfolioTransport = (section: Section, session: Session) => Promise<unknown>;

export async function loadPortfolio(section: Section, session: Session | null, organization?: string, check?: PortfolioPermissionCheck, transport?: PortfolioTransport) {
  if (!session || !organization || !check || !transport || !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now()) return { status: 'denied' as const };
  try {
    if (await check(session, organization, 'portfolio:read') !== true) return { status: 'denied' as const };
    const response = await transport(section, session);
    if (!response || typeof response !== 'object' || !('contract_version' in response) || response.contract_version !== 1 || !('data' in response)) return { status: 'unavailable' as const };
    return { status: 'available' as const, data: response.data };
  } catch { return { status: 'unavailable' as const }; }
}
