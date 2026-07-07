import { baseApi } from '@/shared/api/baseApi';
import type { ProfileStats } from './profile.model';

export const profileApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProfileStats: builder.query<ProfileStats, void>({
            query: () => '/profile/stats',
        }),
    }),
});

export const { useGetProfileStatsQuery } = profileApi;