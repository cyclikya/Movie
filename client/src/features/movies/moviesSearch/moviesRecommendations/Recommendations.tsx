import MovieRow from '@common/movies/MovieRow';
import { useGetPopularFilmsQuery, useGetPopularSeriesQuery } from '@shared/api/movies/movies.api';

function Recommendations() {
    const { data: films, isLoading: isFilmsLoading } = useGetPopularFilmsQuery();
    const { data: series, isLoading: isSeriesLoading } = useGetPopularSeriesQuery();

    return (
        <>
            <MovieRow title="Фильмы по вашим предпочтениям" movies={films} isLoading={isFilmsLoading} />
            <MovieRow title="Сериалы по вашим предпочтениям" movies={series} isLoading={isSeriesLoading} />
        </>
    );
}

export default Recommendations;