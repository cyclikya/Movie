import { Navigate } from 'react-router-dom';
import UserProfile from '@/features/users/userProfile/UserProfile';
import { useUserPage } from './page.hook';

function UserPage() {
    const { userId, isValid } = useUserPage();

    if (!isValid) {
        return <Navigate to="/" replace />;
    }

    return <UserProfile id={userId} />;
}

export default UserPage;