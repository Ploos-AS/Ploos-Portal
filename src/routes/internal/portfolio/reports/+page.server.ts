import { error } from '@sveltejs/kit';
export const load = ({ setHeaders }) => {
  setHeaders({ 'cache-control': 'no-store' });
  error(403, 'Private report access unavailable');
};
