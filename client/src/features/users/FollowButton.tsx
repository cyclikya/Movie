import { Button } from '@/shared/ui/button';
import { useFollowMutation, useUnfollowMutation } from '@shared/api/users/users.api';
import type { Relationship } from '@shared/api/users/users.model';

type FollowButtonProps = {
    userId: number;
    relationship: Relationship;
    isPrivate: boolean;
};

function FollowButton({ userId, relationship, isPrivate }: FollowButtonProps) {
    const [follow, { isLoading: isFollowLoading }] = useFollowMutation();
    const [unfollow, { isLoading: isUnfollowLoading }] = useUnfollowMutation();
    const isBusy = isFollowLoading || isUnfollowLoading;

    if (relationship === 'self') {
        return null;
    }

    if (relationship === 'following') {
        return <Button variant="outline" disabled={isBusy} onClick={() => unfollow(userId)}>Вы подписаны</Button>;
    }

    if (relationship === 'requested') {
        return <Button variant="outline" disabled={isBusy} onClick={() => unfollow(userId)}>Запрос отправлен</Button>;
    }

    return (
        <Button variant="success" disabled={isBusy} onClick={() => follow(userId)}>
            {isPrivate ? 'Запросить' : 'Подписаться'}
        </Button>
    );
}

export default FollowButton;