import Poster from '@common/movies/Poster';
import MovieActors from './MovieActors/MovieActors';
import MovieRow from '@common/movies/MovieRow';
import Reviews from '@/features/reviews/Reviews';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    Menubar,
    MenubarMenu,
    MenubarTrigger,
    MenubarContent,
    MenubarItem,
} from '@/shared/ui/menubar';
import { useMovieView } from './MovieView.hook';

type MovieViewProps = {
    id: number;
};

function MovieView({ id }: MovieViewProps) {
    const { data, isLoading, listInfo, listLabel, handleAdd } = useMovieView(id);

    if (isLoading || !data) {
        return <div className="h-96 animate-pulse rounded-xl bg-secondary" />;
    }

    const { movie, similars, actors, trailer } = data;

    return (
        <div>
            <div className="flex gap-6">
                <Poster src={movie.poster} title={movie.title} />
                <div className="flex-1">
                    <h1 className="text-2xl font-medium text-white">
                        {movie.title} <span className="font-normal text-gray-500">({movie.year})</span>
                    </h1>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        {movie.genres.map((item) => (
                            <Badge key={item} variant="secondary">{item}</Badge>
                        ))}
                        {movie.ageLimit && <Badge variant="outline">{movie.ageLimit}</Badge>}
                        {movie.duration && <span className="text-xs text-gray-400">{movie.duration}</span>}
                    </div>

                    <div className="mt-3 flex gap-2">
                        {movie.ratingKp > 0 && <Badge className="bg-amber-500/15 text-amber-300">★ КП {movie.ratingKp}</Badge>}
                        {movie.ratingImdb > 0 && <Badge variant="secondary">IMDb {movie.ratingImdb}</Badge>}
                    </div>

                    <p className="mt-3 text-sm text-gray-400">{movie.countries.join(', ')}</p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-300">{movie.description}</p>

                    <div className="mt-5 flex items-center gap-3">
                        <Menubar>
                            <MenubarMenu>
                                <MenubarTrigger className="bg-primary text-primary-foreground hover:bg-primary/90">
                                    {listLabel}
                                </MenubarTrigger>
                                <MenubarContent>
                                    <MenubarItem onClick={() => handleAdd('planned')}>Посмотрю {listInfo?.status === 'planned' && '✓'}</MenubarItem>
                                    <MenubarItem onClick={() => handleAdd('watching')}>Смотрю {listInfo?.status === 'watching' && '✓'}</MenubarItem>
                                    <MenubarItem onClick={() => handleAdd('watched')}>Посмотрел {listInfo?.status === 'watched' && '✓'}</MenubarItem>
                                </MenubarContent>
                            </MenubarMenu>
                        </Menubar>

                        <Button
                            variant="secondary"
                            disabled={!trailer}
                            onClick={() => trailer && window.open(trailer, '_blank')}
                        >
                            Трейлер
                        </Button>
                    </div>
                </div>
            </div>

            <MovieActors actors={actors} />
            <MovieRow title="Похожие фильмы" movies={similars} />
            <Reviews kinopoiskId={id} />
        </div>
    );
}

export default MovieView;