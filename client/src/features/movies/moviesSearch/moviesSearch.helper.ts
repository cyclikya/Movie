import type { MovieFilters } from '@shared/api/movies/movies.model';

export const YEAR_MIN = 1950;
export const YEAR_MAX = new Date().getFullYear();

export const EMPTY_FILTERS: MovieFilters = {
    genres: [],
    countries: [],
    yearFrom: YEAR_MIN,
    yearTo: YEAR_MAX,
    ratingFrom: 0,
    ratingTo: 10,
};

export function countActive(filters: MovieFilters): number {
    let count = filters.genres.length + filters.countries.length;
    if (filters.yearFrom !== YEAR_MIN || filters.yearTo !== YEAR_MAX) count += 1;
    if (filters.ratingFrom !== 0 || filters.ratingTo !== 10) count += 1;
    return count;
}

export const SORTS = [
    { value: 'RATING', label: 'По рейтингу' },
    { value: 'NUM_VOTE', label: 'По популярности' },
    { value: 'YEAR', label: 'По году' },
];