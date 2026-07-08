import { Button } from '@/shared/ui/button';
import { useUnfollowMutation } from '@shared/api/users/users.api';
import type { UserRelation } from '@shared/api/users/users.model';

function FollowingAction({ user }: { user: UserRelation }) {
    const [unfollow, { isLoading }] = useUnfollowMutation();

    return (
        <Button
            variant={user.followsMe ? 'destructive' : 'secondary'}
            disabled={isLoading}
            onClick={() => unfollow(user.id)}
        >
            {user.followsMe ? 'Удалить из друзей' : 'Отписаться'}
        </Button>
    );
}

export default FollowingAction;