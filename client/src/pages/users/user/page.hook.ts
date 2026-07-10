import { useParams } from 'react-router-dom';

export function useUserPage() {
    const { id } = useParams();
    const userId = Number(id);
    const isValid = Boolean(id) && !Number.isNaN(userId);

    return { userId, isValid };
}