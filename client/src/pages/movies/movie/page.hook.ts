import { useParams } from 'react-router-dom';

export function useMoviePage() {
    const { id } = useParams();
    const filmId = Number(id);
    const isValid = Boolean(id) && !Number.isNaN(filmId);

    return { filmId, isValid };
}