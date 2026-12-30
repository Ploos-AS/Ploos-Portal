import { error } from '@sveltejs/kit';
import { sections, loadPortfolio, type Section } from '$lib/server/portfolio-client';

export const load = async ({ params, setHeaders }) => {
  setHeaders({ 'cache-control': 'no-store' });
  // Independently deny access until trusted session and Core adapters exist.
  const section = params.section as Section;
  if (!sections.includes(section) || section === 'summary') error(404, 'Not found');
  const result = await loadPortfolio(section, null);
  if (result.status === 'denied') error(403, 'Portfolio access unavailable');
  return { section, result };
};
