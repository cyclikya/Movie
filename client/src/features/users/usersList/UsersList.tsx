import type { ReactNode } from 'react';
import UserCard from '../userCard/UserCard';
import type { UserListItem } from '@shared/api/users/users.model';

type UsersListProps<T extends UserListItem> = {
    users: T[];
    emptyText?: string;
    renderAction?: (user: T) => ReactNode;
};

function UsersList<T extends UserListItem>({ users, emptyText = 'Пусто', renderAction }: UsersListProps<T>) {
    if (users.length === 0) {
        return <p className="text-sm text-gray-500">{emptyText}</p>;
    }

    return (
        <div className="flex flex-col gap-2">
            {users.map((user) => (
                <UserCard key={user.id} user={user} action={renderAction?.(user)} />
            ))}
        </div>
    );
}

export default UsersList;