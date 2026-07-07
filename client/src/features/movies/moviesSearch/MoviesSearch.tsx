import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { useMovieSearch } from './moviesSearch.hook';
import SearchFilters from './SearchFilters';
import SearchResults from './SearchResults';
import SortMenu from './SortMenu';
import Recommendations from './moviesRecommendations/Recommendations';

function MoviesSearch() {
    const search = useMovieSearch();
    const [filtersOpen, setFiltersOpen] = useState<boolean>(false);

    return (
        <div className="space-y-6">
            <div className="pt-6 text-center">
                <h1 className="mb-5 text-2xl font-medium text-white">Что будем смотреть?</h1>

                <div className="mx-auto flex max-w-3xl items-center gap-2">
                    <Input
                        value={search.searchInput}
                        onChange={(e) => search.setSearchInput(e.target.value)}
                        placeholder="Название фильма или сериала…"
                        className="h-11 flex-1 text-base"
                        autoFocus
                    />
                    <SortMenu value={search.sort} onChange={search.setSort} />
                    <Button
                        variant="outline"
                        onClick={() => setFiltersOpen((open) => !open)}
                        className="h-11 gap-2"
                    >
                        <SlidersHorizontal className="size-4" />
                        Фильтры
                        {search.activeCount > 0 && (
                            <span className="rounded-full bg-primary px-1.5 text-xs text-white">
                                {search.activeCount}
                            </span>
                        )}
                    </Button>
                </div>
            </div>

            <div className="mx-auto max-w-3xl">
                <SearchFilters
                    value={search.filters}
                    onChange={search.setFilters}
                    onReset={search.resetFilters}
                    open={filtersOpen}
                    yearMin={search.yearMin}
                    yearMax={search.yearMax}
                />
            </div>

            {search.showResults && (
                <SearchResults results={search.results} isFetching={search.isFetching} />
            )}

            <Recommendations />
        </div>
    );
}

export default MoviesSearch;