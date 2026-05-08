import { useState, useCallback, useRef } from 'react';
import { Issue, IssueType, IssueStatus } from '../types/issue';

// Mock data — replace these with real API calls once backend is connected
import { MOCK_ISSUES } from '../constants/mockIssues';

export interface IssueFilters {
  type?:   IssueType;
  status?: IssueStatus;
  city?:   string;
  ward?:   string;
}

interface UseIssuesReturn {
  issues:      Issue[];
  loading:     boolean;
  refreshing:  boolean;
  error:       string | null;
  hasNextPage: boolean;
  filters:     IssueFilters;

  fetchIssues:  (reset?: boolean) => Promise<void>;
  refresh:      () => Promise<void>;
  loadMore:     () => Promise<void>;
  setFilters:   (f: IssueFilters) => void;
  clearFilters: () => void;
}

const PAGE_SIZE = 10;

export function useIssues(initialFilters: IssueFilters = {}): UseIssuesReturn {
  const [issues,     setIssues]     = useState<Issue[]>([]);
  const [loading,    setLoading]    = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error,      setError]      = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [filters,    setFiltersState] = useState<IssueFilters>(initialFilters);

  const pageRef = useRef(1);

  // ── Core fetch ───────────────────────────────────────────────────────────
  const fetchIssues = useCallback(async (reset = false) => {
    if (reset) {
      pageRef.current = 1;
      setLoading(true);
    }

    setError(null);

    try {
      // ── Replace this block with a real API call ──────────────────────────
      // const response = await issueService.getIssues({
      //   ...filters,
      //   page:  pageRef.current,
      //   limit: PAGE_SIZE,
      // });
      // const { data: { issues: newIssues, meta } } = response;
      // ────────────────────────────────────────────────────────────────────

      // Simulate API delay
      await new Promise(r => setTimeout(r, 600));

      // Filter mock data by active filters
      let filtered = [...MOCK_ISSUES];
      if (filters.type)   filtered = filtered.filter(i => i.type   === filters.type);
      if (filters.status) filtered = filtered.filter(i => i.status === filters.status);

      const start      = (pageRef.current - 1) * PAGE_SIZE;
      const newIssues  = filtered.slice(start, start + PAGE_SIZE);
      const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

      setIssues(prev => reset ? newIssues : [...prev, ...newIssues]);
      setHasNextPage(pageRef.current < totalPages);
    } catch {
      setError('Failed to load issues. Pull down to retry.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [filters]);

  // ── Pull-to-refresh ──────────────────────────────────────────────────────
  const refresh = useCallback(async () => {
    setRefreshing(true);
    await fetchIssues(true);
  }, [fetchIssues]);

  // ── Infinite scroll ──────────────────────────────────────────────────────
  const loadMore = useCallback(async () => {
    if (!hasNextPage || loading) return;
    pageRef.current += 1;
    await fetchIssues(false);
  }, [hasNextPage, loading, fetchIssues]);

  // ── Filter management ────────────────────────────────────────────────────
  const setFilters = useCallback((newFilters: IssueFilters) => {
    setFiltersState(newFilters);
    pageRef.current = 1;
  }, []);

  const clearFilters = useCallback(() => {
    setFiltersState({});
    pageRef.current = 1;
  }, []);

  return {
    issues,
    loading,
    refreshing,
    error,
    hasNextPage,
    filters,
    fetchIssues,
    refresh,
    loadMore,
    setFilters,
    clearFilters,
  };
}