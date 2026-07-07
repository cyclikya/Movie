import { useGetMyListFullQuery } from '@shared/api/movies/userMovies.api';
import { useGetProfileStatsQuery } from '@shared/api/profile/profile.api';
import {SECTIONS} from './profile.helper';


export function useProfile() {
    const { data: movies = [], isLoading } = useGetMyListFullQuery();
    const { data: stats } = useGetProfileStatsQuery();

    const sections = SECTIONS.map((section) => ({
        ...section,
        items: movies.filter((item) => item.status === section.status),
    }));

    return { isLoading, stats, sections };
}