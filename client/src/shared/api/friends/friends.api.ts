import { baseApi } from '@/shared/api/baseApi';
import type { Friend } from './friends.model';

export const friendsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getFriends: builder.query<Friend[], void>({
            query: () => '/friends',
        }),
    }),
});

export const { useGetFriendsQuery } = friendsApi;