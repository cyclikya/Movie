import { useState } from 'react';
import { Input } from '@/shared/ui/input';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useSearchUsersQuery } from '@shared/api/users/users.api';
import UsersList from '../usersList/UsersList';

function UsersSearch() {
    const [text, setText] = useState<string>('');
    const query = useDebounce(text.trim());
    const hasQuery = query.length >= 2;

    const { data: users = [], isFetching } = useSearchUsersQuery(query, { skip: !hasQuery });

    return (
        <div className="space-y-4">
            <Input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Поиск по логину…"
                className="max-w-md"
            />

            {hasQuery && (
                isFetching ? (
                    <p className="text-sm text-gray-500">Ищем…</p>
                ) : (
                    <UsersList users={users} emptyText="Никого не найдено" />
                )
            )}
        </div>
    );
}

export default UsersSearch;