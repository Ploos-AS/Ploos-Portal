import { error } from '@sveltejs/kit';
import { portfolioNavigation } from '#lib/server/portfolio-navigation';

// No trusted session store or Core permission client is configured.
// Keep the entire internal namespace closed until both are integrated.
export const prerender = false;
export const load = async ({ setHeaders }) => {
  setHeaders({ 'cache-control': 'no-store' });
  const links = await portfolioNavigation(null);
  if (!links.length) error(403, 'Portfolio access unavailable');
  return { links };
};
