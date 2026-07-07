import Hero from './Hero/Hero';
import MovieRow from '@common/movies/MovieRow';
import RegisterCta from '@common/auth/RegisterCta';
import { useHome } from './home.hook';

function Home() {
    const { user, heroMovie, restPopular, popularLoading, premieres, premieresLoading } = useHome();

    return (
        <div>
            <Hero movie={heroMovie} />
            <MovieRow title="Популярное" movies={restPopular} isLoading={popularLoading} />
            <MovieRow title="Новинки" movies={premieres} isLoading={premieresLoading} />
            {user ? (
                <MovieRow title="Рекомендации для тебя" />
            ) : (
                <RegisterCta />
            )}
        </div>
    );
}

export default Home;