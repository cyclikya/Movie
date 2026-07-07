import { useGetMoviePageQuery } from '@shared/api/movies/movies.api';
import { useAddToListMutation } from '@shared/api/movies/userMovies.api';
import { useMovieListInfo } from '@/features/@common/movies/hooks/useMovieListInfo';
import { useToast } from '@/shared/ui/toast-context';
import { getListLabel } from './MovieView.helper';

export function useMovieView(filmId: number) {
    const { data, isLoading } = useGetMoviePageQuery(filmId, { skip: !filmId });
    const [addToList] = useAddToListMutation();
    const { success, error } = useToast();
    const listInfo = useMovieListInfo(filmId);
    const listLabel = getListLabel(listInfo?.status);

    const handleAdd = async (status: string) => {
        try {
            await addToList({ kinopoiskId: filmId, status }).unwrap();
            success('Добавлено в список');
        } catch {
            error('Войдите, чтобы добавить в список');
        }
    };

    return { data, isLoading, listInfo, listLabel, handleAdd };
}