import { Button } from '@/shared/ui/button';
import { useFollowMutation } from '@shared/api/users/users.api';
import type { UserRelation } from '@shared/api/users/users.model';

function FollowerAction({ user }: { user: UserRelation }) {
    const [follow, { isLoading }] = useFollowMutation();

    if (user.iFollow) {
        return <Button variant="outline" disabled>Уже друзья</Button>;
    }

    return (
        <Button variant="success" disabled={isLoading} onClick={() => follow(user.id)}>
            Добавить в ответ
        </Button>
    );
}

export default FollowerAction;