import { useMemo } from 'react';
import Fuse from 'fuse.js';
import { TERMS } from '../data/terms';

const options = {
  keys: ['term', 'fullForm', 'category', 'eli5', 'slug'],
  threshold: 0.3,
};

export function useSearch(query: string) {
  const fuse = useMemo(() => new Fuse(TERMS, options), []);

  return useMemo(() => {
    if (!query) return TERMS;
    return fuse.search(query).map(result => result.item);
  }, [fuse, query]);
}
