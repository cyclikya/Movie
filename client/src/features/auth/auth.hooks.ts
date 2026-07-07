import { useAppSelector } from '@/shared/hooks/hooks';
import { selectUser } from '@shared/store/slices/auth';

export const useAuthUser = () => useAppSelector(selectUser);