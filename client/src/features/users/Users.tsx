import { useState } from 'react';
import { Search } from 'lucide-react';
import { Tabs } from '@base-ui/react/tabs';
import { Input } from '@/shared/ui/input';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useAuthUser } from '@/features/auth/auth.hooks';
import {
    useSearchUsersQuery,
    useGetPopularUsersQuery,
    useGetFollowingQuery,
    useGetFollowersQuery,
} from '@shared/api/users/users.api';
import UsersList from './usersList/UsersList';
import UserTile from './UserTile';
import FollowingAction from './FollowingAction';
import FollowerAction from './FollowerAction';

const TAB = 'cursor-pointer px-4 py-2 text-sm text-gray-400 outline-none transition-colors data-[selected]:text-white';

function Users() {
    const user = useAuthUser();
    const [text, setText] = useState<string>('');
    const query = useDebounce(text.trim());
    const hasQuery = query.length >= 2;

    const { data: searchResults = [], isFetching } = useSearchUsersQuery(query, { skip: !hasQuery });
    const { data: popular = [] } = useGetPopularUsersQuery();
    const { data: following = [] } = useGetFollowingQuery(undefined, { skip: !user });
    const { data: followers = [] } = useGetFollowersQuery(undefined, { skip: !user });

    return (
        <div className="space-y-8">
            <div className="pt-6 text-center">
                <h1 className="mb-5 text-2xl font-medium text-white">Кого будем искать?</h1>
                <div className="relative mx-auto max-w-xl">
                    <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-500" />
                    <Input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Поиск людей по логину…"
                        className="h-12 pl-11 text-base"
                    />
                </div>
            </div>

            {hasQuery ? (
                isFetching ? (
                    <p className="text-sm text-gray-500">Ищем…</p>
                ) : (
                    <UsersList users={searchResults} emptyText="Никого не найдено" />
                )
            ) : (
                <div>
                    <h2 className="mb-3 text-sm text-gray-400">Популярные</h2>
                    {popular.length === 0 ? (
                        <p className="text-sm text-gray-500">Пока никого</p>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                            {popular.map((item) => (
                                <UserTile key={item.id} user={item} />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {user && (
                <Tabs.Root defaultValue="following">
                    <Tabs.List className="relative flex gap-1 border-b border-white/10">
                        <Tabs.Tab value="following" className={TAB}>
                            Подписки <span className="text-gray-600">{following.length}</span>
                        </Tabs.Tab>
                        <Tabs.Tab value="followers" className={TAB}>
                            Подписчики <span className="text-gray-600">{followers.length}</span>
                        </Tabs.Tab>
                        <Tabs.Indicator className="absolute bottom-0 left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] bg-primary transition-all duration-200" />
                    </Tabs.List>

                    <Tabs.Panel value="following" className="pt-5">
                        <UsersList users={following} emptyText="Нет подписок" renderAction={(item) => <FollowingAction user={item} />} />
                    </Tabs.Panel>

                    <Tabs.Panel value="followers" className="pt-5">
                        <UsersList users={followers} emptyText="Нет подписчиков" renderAction={(item) => <FollowerAction user={item} />} />
                    </Tabs.Panel>
                </Tabs.Root>
            )}
        </div>
    );
}

export default Users;