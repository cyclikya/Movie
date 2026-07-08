export type User = {
    id: number;
    login: string;
    email?: string;
};

export type AuthResponse = {
    accessToken: string;
    refreshToken: string;
    user: User;
};

export type LoginRequest = {
    identifier: string;
    password: string;
};

export type RegisterRequest = {
    login: string;
    email: string;
    password: string;
};