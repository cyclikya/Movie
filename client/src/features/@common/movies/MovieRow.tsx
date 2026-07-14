import MovieCard from './MovieCard';
import ScrollRow from '@/shared/components/ScrollRow';
import type { Movie } from '@/shared/api/movies/movies.model';

type MovieRowProps = {
    title: string;
    movies?: Movie[];
    isLoading?: boolean;
};

function MovieRow({ title, movies = [], isLoading = false }: MovieRowProps) {
    return (
        <ScrollRow title={title}>
            {isLoading
                ? Array.from({ length: 7 }).map((_, i) => (
                      <div key={i} className="h-72 w-48 flex-none animate-pulse rounded-lg bg-secondary" />
                  ))
                : movies.map((movie) => (
                      <div key={movie.id} className="w-48 flex-none">
                          <MovieCard movie={movie} />
                      </div>
                  ))
            }
        </ScrollRow>
    );
}

export default MovieRow;