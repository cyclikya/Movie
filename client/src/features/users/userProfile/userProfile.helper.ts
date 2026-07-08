import type { MyMovieCard } from '@shared/api/movies/movies.model';

export const SECTIONS: { status: MyMovieCard['status']; title: string }[] = [
    { status: 'planned', title: 'Посмотрю' },
    { status: 'watching', title: 'Смотрю' },
    { status: 'watched', title: 'Просмотрено' },
];