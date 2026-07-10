import { baseApi } from '@/shared/api/baseApi';
import { BaseApiTags } from '@/shared/api/tags';
import type { UserProfile, UserListItem, UserRelation, PopularUser} from './users.model';

export const usersApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getUser: builder.query<UserProfile, number>({
            query: (id) => `/users/${id}`,
            providesTags: (_result, _error, id) => [{ type: BaseApiTags.User, id }],
        }),
        follow: builder.mutation<unknown, number>({
            query: (id) => ({ url: `/follow/${id}`, method: 'POST' }),
            invalidatesTags: (_result, _error, id) => [{ type: BaseApiTags.User, id }, BaseApiTags.Follows],
        }),
        unfollow: builder.mutation<unknown, number>({
            query: (id) => ({ url: `/follow/${id}`, method: 'DELETE' }),
            invalidatesTags: (_result, _error, id) => [{ type: BaseApiTags.User, id }, BaseApiTags.Follows],
        }),
        searchUsers: builder.query<UserListItem[], string>({
            query: (q) => `/users/search?q=${encodeURIComponent(q)}`,
        }),
        getRequests: builder.query<UserListItem[], void>({
            query: () => '/requests',
            providesTags: [BaseApiTags.Requests],
        }),
        approveRequest: builder.mutation<unknown, number>({
            query: (id) => ({ url: `/requests/${id}/approve`, method: 'POST' }),
            invalidatesTags: [BaseApiTags.Requests, BaseApiTags.Follows],
        }),
        rejectRequest: builder.mutation<unknown, number>({
            query: (id) => ({ url: `/requests/${id}/reject`, method: 'POST' }),
            invalidatesTags: [BaseApiTags.Requests],
        }),
        getFollowers: builder.query<UserRelation[], void>({
            query: () => '/followers',
            providesTags: [BaseApiTags.Follows],
        }),
        getFollowing: builder.query<UserRelation[], void>({
            query: () => '/following',
            providesTags: [BaseApiTags.Follows],
        }),
        getPopularUsers: builder.query<PopularUser[], void>({
            query: () => '/users/popular',
            providesTags: [BaseApiTags.Follows],
        }),
    }),
});

export const {
    useGetUserQuery,
    useFollowMutation,
    useUnfollowMutation,
    useSearchUsersQuery,
    useGetFollowersQuery,
    useGetFollowingQuery,
    useGetRequestsQuery,
    useApproveRequestMutation,
    useRejectRequestMutation,
    useGetPopularUsersQuery,
} = usersApi;