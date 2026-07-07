import { useOutletContext } from 'react-router-dom';
import { useAuthUser } from '@/features/auth/auth.hooks';
import type { LayoutContext } from '@/shared/components/Layout';

export function useProfilePage() {
    const user = useAuthUser();
    const { openAuth } = useOutletContext<LayoutContext>();

    return { user, isGuest: !user, openAuth };
}