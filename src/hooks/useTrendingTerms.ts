import { useEffect, useState } from 'react';
import { TERMS } from '../data/terms';

const CACHE_KEY = 'xplore:trending-cache';
const CACHE_TTL_MS = 60 * 60 * 1000; // 60 minutes
const TOP_STORIES_URL = 'https://hacker-news.firebaseio.com/v0/topstories.json';
const ITEM_URL = 'https://hacker-news.firebaseio.com/v0/item';
const FETCH_LIMIT = 30;
const FALLBACK_SLUGS = ['gpu', 'ram', 'llm', 'api', 'docker'];

interface TrendingCache {
  fetchedAt: number;
  slugs: string[];
}

interface HNItem {
  title?: string;
}

function readCache(): TrendingCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TrendingCache;
    if (
      typeof parsed?.fetchedAt !== 'number' ||
      !Array.isArray(parsed?.slugs) ||
      !parsed.slugs.every(slug => typeof slug === 'string')
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(cache: TrendingCache): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // localStorage can be unavailable (private mode, quota); trending is
    // non-critical, so a failed write is safe to ignore.
  }
}

/**
 * Counts case-insensitive whole-word matches of glossary terms inside a title.
 * Multi-word names ("Node.js", "IP Address") are matched on their term display
 * string at word boundaries; punctuation like "." in "Node.js" is allowed to
 * sit at a boundary.
 */
function matchTermsInTitle(title: string): Map<string, number> {
  const hits = new Map<string, number>();
  for (const entry of TERMS) {
    const escaped = entry.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
    const matches = title.match(new RegExp(pattern.source, 'gi'));
    const count = matches ? matches.length : 0;
    if (count > 0) hits.set(entry.slug, count);
  }
  return hits;
}

function rankSlugs(titles: string[]): string[] {
  const scores = new Map<string, number>();
  for (const title of titles) {
    if (!title) continue;
    for (const [slug, count] of matchTermsInTitle(title)) {
      scores.set(slug, (scores.get(slug) ?? 0) + count);
    }
  }
  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([slug]) => slug);
}

/**
 * Pads a ranked slug list up to 5 entries with unique static fallback
 * slugs so the trending row always renders a balanced set of chips.
 */
function padToFallback(slugs: string[]): string[] {
  const padded = [...new Set(slugs)];
  for (const fallback of FALLBACK_SLUGS) {
    if (padded.length >= FALLBACK_SLUGS.length) break;
    if (!padded.includes(fallback)) padded.push(fallback);
  }
  return padded.slice(0, FALLBACK_SLUGS.length);
}

async function fetchTrendingSlugs(signal: AbortSignal): Promise<string[]> {
  const response = await fetch(TOP_STORIES_URL, { signal });
  if (!response.ok) throw new Error(`Hacker News topstories request failed (${response.status})`);

  const storyIds = (await response.json()) as number[];
  const itemRequests = storyIds.slice(0, FETCH_LIMIT).map(async id => {
    try {
      const itemResponse = await fetch(`${ITEM_URL}/${id}.json`, { signal });
      if (!itemResponse.ok) return null;
      const item = (await itemResponse.json()) as HNItem | null;
      return item?.title ?? null;
    } catch (error) {
      if ((error as Error).name === 'AbortError') throw error;
      return null; // a single failed item never sinks the whole fetch
    }
  });

  const items = await Promise.all(itemRequests);
  return rankSlugs(items.filter((title): title is string => title !== null));
}

export function useTrendingTerms(): string[] {
  const [slugs, setSlugs] = useState<string[]>(() => {
    const cached = readCache();
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS && cached.slugs.length > 0) {
      return padToFallback(cached.slugs);
    }
    return FALLBACK_SLUGS;
  });

  useEffect(() => {
    const cached = readCache();
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS && cached.slugs.length > 0) {
      setSlugs(padToFallback(cached.slugs));
      return;
    }

    const controller = new AbortController();
    let cancelled = false;

    fetchTrendingSlugs(controller.signal)
      .then(fresh => {
        if (cancelled) return;
        const next = fresh.length > 0 ? fresh : FALLBACK_SLUGS;
        writeCache({ fetchedAt: Date.now(), slugs: next });
        setSlugs(padToFallback(next));
      })
      .catch(() => {
        // Offline, blocked, or aborted: keep the fallback strip rendering.
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return slugs;
}