import type { ReactNode } from 'react';
import { Virtuoso } from 'react-virtuoso';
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
        <Virtuoso
            useWindowScroll
            data={users}
            itemContent={(_index, user) => (
                <div className="pb-2">
                    <UserCard user={user} action={renderAction?.(user)} />
                </div>
            )}
        />
    );
}

export default UsersList;
