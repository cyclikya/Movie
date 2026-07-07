import MovieCard from '@common/movies/MovieCard';
import type { Movie } from '@/shared/api/movies/movies.model';

type SearchResultsProps = {
    results: Movie[];
    isFetching: boolean;
};

function SearchResults({ results, isFetching }: SearchResultsProps) {
    return (
        <section>
            <h2 className="mb-3 text-base font-medium text-white">
                Результаты
                {!isFetching && results.length > 0 && (
                    <span className="text-gray-500"> · {results.length}</span>
                )}
            </h2>

            {isFetching ? (
                <div className="flex flex-wrap gap-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="h-72 w-48 animate-pulse rounded-lg bg-secondary" />
                    ))}
                </div>
            ) : results.length === 0 ? (
                <p className="text-sm text-gray-500">Ничего не найдено.</p>
            ) : (
                <div className="flex flex-wrap gap-3">
                    {results.map((item) => (
                        <MovieCard key={item.id} movie={item} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default SearchResults;