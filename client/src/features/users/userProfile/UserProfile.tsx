import { Tabs } from '@base-ui/react/tabs';
import { getAvatarColor } from '@/shared/lib/avatar-color';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import MovieCard from '@common/movies/MovieCard';
import Stat from './Stat';
import FollowButton from '../FollowButton';
import { useUserProfile } from './userProfile.hook';

type UserProfileProps = {
    id: number;
};

function UserProfile({ id }: UserProfileProps) {
    const { profile, isLoading, sections } = useUserProfile(id);

    if (isLoading || !profile) {
        return <div className="h-40 animate-pulse rounded-xl bg-secondary" />;
    }

    const watched = sections.find((section) => section.status === 'watched')?.items.length ?? 0;

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-6 rounded-2xl p-6">
                <Avatar className="size-20 text-2xl">
                    <AvatarFallback style={{ backgroundColor: getAvatarColor(profile.id) }} className="text-white">
                        {profile.login[0]?.toUpperCase()}
                    </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                    <h1 className="text-2xl font-medium text-white">{profile.login}</h1>
                    {profile.email && <p className="text-sm text-gray-400">{profile.email}</p>}
                </div>

                <div className="flex items-center gap-8">
                    <Stat value={profile.followers} label="Подписчики" />
                    <Stat value={profile.following} label="Подписки" />
                    <Stat value={watched} label="Просмотрено" />
                    {!profile.isSelf && (
                        <FollowButton userId={profile.id} relationship={profile.relationship} isPrivate={profile.isPrivate} />
                    )}
                </div>
            </div>

            {profile.canView ? (
                <Tabs.Root defaultValue="planned">
                    <Tabs.List className="relative flex gap-1 border-b border-white/10">
                        {sections.map((section) => (
                            <Tabs.Tab
                                key={section.status}
                                value={section.status}
                                className="cursor-pointer px-4 py-2 text-sm text-gray-400 outline-none transition-colors data-[selected]:text-white"
                            >
                                {section.title} <span className="text-gray-600">{section.items.length}</span>
                            </Tabs.Tab>
                        ))}
                        <Tabs.Indicator className="absolute bottom-0 left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] bg-primary transition-all duration-200" />
                    </Tabs.List>

                    {sections.map((section) => (
                        <Tabs.Panel key={section.status} value={section.status} className="pt-5">
                            {section.items.length === 0 ? (
                                <p className="text-sm text-gray-500">Пусто</p>
                            ) : (
                                <div className="flex flex-wrap gap-3">
                                    {section.items.map((item) => (
                                        <MovieCard key={item.id} movie={item} showRibbon={false} />
                                    ))}
                                </div>
                            )}
                        </Tabs.Panel>
                    ))}
                </Tabs.Root>
            ) : (
                <div className="rounded-2xl bg-card p-10 text-center">
                    <p className="text-sm text-gray-400">Это закрытый профиль. Подпишись, чтобы видеть списки.</p>
                </div>
            )}
        </div>
    );
}

export default UserProfile;