import Hero from './Hero/Hero';
import MovieRow from '@common/movies/MovieRow';
import RegisterCta from '@common/auth/RegisterCta';
import { useHome } from './home.hook';

function Home() {
    const { user, heroMovie, restPopular, isPopularLoading, premieres, isPremieresLoading } = useHome();

    return (
        <div>
            <Hero movie={heroMovie} />
            <MovieRow title="Популярное" movies={restPopular} isLoading={isPopularLoading} />
            <MovieRow title="Новинки" movies={premieres} isLoading={isPremieresLoading} />
            {user ? (
                <MovieRow title="Рекомендации для тебя" />
            ) : (
                <RegisterCta />
            )}
        </div>
    );
}

export default Home;