import Profile from '@/features/profile/Profile';
import { Button } from '@/shared/ui/button';
import { useProfilePage } from './page.hook';

function ProfilePage() {
    const { user, isGuest, openAuth } = useProfilePage();

    // гость — дальше грузить списки нет смысла
    if (isGuest || !user) {
        return (
            <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-4 rounded-2xl bg-card p-10 text-center">
                <h1 className="text-xl font-medium text-white">Личный кабинет</h1>
                <p className="text-sm text-gray-400">
                    Войди или зарегистрируйся, чтобы вести свои списки фильмов, писать отзывы и следить за друзьями.
                </p>
                <Button onClick={openAuth}>Войти или зарегистрироваться</Button>
            </div>
        );
    }

    return <Profile user={user} />;
}

export default ProfilePage;