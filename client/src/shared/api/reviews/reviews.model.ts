export type Review = {
    id: number;
    userId: number;
    login: string | null;
    rating: number;
    text: string;
};