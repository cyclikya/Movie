import { VirtuosoGrid } from 'react-virtuoso';
import MovieCard from './MovieCard';
import type { Movie } from '@/shared/api/movies/movies.model';     

type MovieGridProps = {
    movies: Movie[];
    showRibbon?: boolean;
    endReached?: () => void;
    height?: number;
};

function MovieGrid({ movies, showRibbon = true, endReached, height = 640 }: MovieGridProps) {
    return (
        <VirtuosoGrid
            className="thin-scroll"
            style={{ height }}
            data={movies}
            endReached={endReached}
            listClassName="flex flex-wrap"
            itemClassName="w-1/2 p-1.5 sm:w-1/4 lg:w-1/6"
            itemContent={(_index, movie) => <MovieCard movie={movie} showRibbon={showRibbon} />}
        />
    );
}

export default MovieGrid;
