import MovieRow from '@common/movies/MovieRow';
import { useGetPopularFilmsQuery, useGetPopularSeriesQuery } from '@shared/api/movies/movies.api';

function Recommendations() {
    const { data: films, isLoading: filmsLoading } = useGetPopularFilmsQuery();
    const { data: series, isLoading: seriesLoading } = useGetPopularSeriesQuery();

    return (
        <>
            <MovieRow title="Фильмы по вашим предпочтениям" movies={films} isLoading={filmsLoading} />
            <MovieRow title="Сериалы по вашим предпочтениям" movies={series} isLoading={seriesLoading} />
        </>
    );
}

export default Recommendations;