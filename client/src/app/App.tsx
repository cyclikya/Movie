import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from '@/shared/ui/ToastProvider';
import { AppRoutes } from '@/shared/constants/routes';
import Layout from '@/shared/components/Layout';
import HomePage from '@/pages/home/page';
import MoviesPage from '@/pages/movies/page';
import UsersPage from '@/pages/users/page';
import ProfilePage from '@/pages/profile/page';
import RoomsPage from '@/pages/rooms/page';
import MoviePage from '@/pages/movies/movie/page';
import UserPage from '@/pages/users/user/page';

function App() {
    return (
        <ToastProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path={AppRoutes.root} element={<HomePage />} />
                        <Route path={AppRoutes.movies} element={<MoviesPage />} />
                        <Route path={AppRoutes.users} element={<UsersPage />} />
                        <Route path={AppRoutes.profile} element={<ProfilePage />} />
                        <Route path={AppRoutes.rooms} element={<RoomsPage />} />
                        <Route path={AppRoutes.movie} element={<MoviePage />} />
                        <Route path={AppRoutes.user} element={<UserPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </ToastProvider>
    );
}

export default App;