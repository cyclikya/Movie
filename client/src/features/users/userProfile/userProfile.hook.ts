import { useGetUserQuery } from '@shared/api/users/users.api';
import { SECTIONS } from './userProfile.helper';

export function useUserProfile(id: number) {
    const { data: profile, isLoading } = useGetUserQuery(id);
    const list = profile?.list ?? [];

    const sections = SECTIONS.map((section) => ({
        ...section,
        items: list.filter((item) => item.status === section.status),
    }));

    return { profile, isLoading, sections };
}