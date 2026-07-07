import { Navigate } from 'react-router-dom';
import MovieView from '@/features/movies/movieView/MovieView';
import { useMoviePage } from './page.hook';

function MoviePage() {
    const { filmId, isValid } = useMoviePage();

    if (!isValid) {
        return <Navigate to="/movies" replace />;
    }

    return <MovieView id={filmId} />;
}

export default MoviePage;