import { useState } from 'react';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useSearchMoviesQuery, useDiscoverQuery } from '@shared/api/movies/movies.api';
import type { MovieFilters } from '@shared/api/movies/movies.model';
import { EMPTY_FILTERS, YEAR_MIN, YEAR_MAX, countActive } from './moviesSearch.helper';

export function useMovieSearch() {
    const [searchInput, setSearchInput] = useState<string>('');
    const [filters, setFilters] = useState<MovieFilters>(EMPTY_FILTERS);
    const [sort, setSort] = useState<string>('RATING');

    const searchQuery = useDebounce(searchInput.trim());
    const activeCount = countActive(filters);
    const hasKeyword = searchQuery.length >= 2;

    const isDiscoverMode = activeCount > 0;
    const isKeywordMode = !isDiscoverMode && hasKeyword;

    const { data: discovered = [], isFetching: isDiscovering } = useDiscoverQuery(
        { ...filters, keyword: hasKeyword ? searchQuery : undefined, order: sort },
        { skip: !isDiscoverMode },
    );
    const { data: found = [], isFetching: isSearching } = useSearchMoviesQuery(searchQuery, {
        skip: !isKeywordMode,
    });

    return {
        searchInput,
        setSearchInput,
        filters,
        setFilters,
        sort,
        setSort,
        activeCount,
        resetFilters: () => setFilters(EMPTY_FILTERS),
        showResults: isDiscoverMode || isKeywordMode,
        results: isDiscoverMode ? discovered : found,
        isFetching: isDiscoverMode ? isDiscovering : isSearching,
        yearMin: YEAR_MIN,
        yearMax: YEAR_MAX,
    };
}