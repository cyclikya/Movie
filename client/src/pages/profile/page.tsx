import UserProfile from '@/features/users/userProfile/UserProfile';
import { Button } from '@/shared/ui/button';
import { useProfilePage } from './page.hook';

function ProfilePage() {
    const { user, isGuest, openAuth } = useProfilePage();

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

    return <UserProfile id={user.id} />;
}

export default ProfilePage;