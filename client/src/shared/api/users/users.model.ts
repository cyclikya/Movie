import type { MyMovieCard } from '@shared/api/movies/movies.model';

export type Relationship = 'self' | 'none' | 'requested' | 'following';

export type UserProfile = {
    id: number;
    login: string;
    email?: string;
    isPrivate: boolean;
    isSelf: boolean;
    relationship: Relationship;
    followers: number;
    following: number;
    canView: boolean;
    list: MyMovieCard[];
};

export type UserListItem = {
    id: number;
    login: string;
};

export type UserRelation = UserListItem & {
    iFollow: boolean;  
    followsMe: boolean;
};

export type PopularUser = UserListItem & {
    followers: number;
    isPrivate: boolean;
    relationship: Relationship;
};
