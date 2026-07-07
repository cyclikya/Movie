import { useGetMyListQuery } from '@/shared/api/movies/userMovies.api';
import type { MyMovie } from '@/shared/api/movies/movies.model';
import { useAuthUser } from '@/features/auth/auth.hooks';

export function useMovieListInfo(kinopoiskId: number): MyMovie | undefined {
    const user = useAuthUser();
    const { data: list } = useGetMyListQuery(undefined, { skip: !user });
    return list?.find((item) => item.kinopoiskId === kinopoiskId);
}