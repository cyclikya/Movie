import { useAppSelector } from '@/shared/hooks/hooks';
import { useGetPopularQuery, useGetPremieresQuery } from '@shared/api/movies/movies.api';
import { MONTHS } from './home.helper';

export function useHome() {
    const user = useAppSelector((state) => state.auth.user);

    const { data: popular, isLoading: isPopularLoading } = useGetPopularQuery();

    const now = new Date();
    const { data: premieres, isLoading: isPremieresLoading } = useGetPremieresQuery({
        year: now.getFullYear(),
        month: MONTHS[now.getMonth()],
    });

    const heroMovie = popular?.find((item) => item.cover);
    const restPopular = popular?.filter((item) => item.id !== heroMovie?.id);

    return {
        user,
        heroMovie,
        restPopular,
        isPopularLoading,
        premieres,
        isPremieresLoading,
    };
}