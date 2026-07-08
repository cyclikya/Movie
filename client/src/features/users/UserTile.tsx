import { Link } from 'react-router-dom';
import { getAvatarColor } from '@/shared/lib/avatar-color';
import FollowButton from './FollowButton';
import type { PopularUser } from '@shared/api/users/users.model';

function UserTile({ user }: { user: PopularUser }) {
    return (
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-card p-4 text-center">
            <Link to={`/users/${user.id}`} className="flex flex-col items-center gap-2">
                <div
                    className="flex size-14 items-center justify-center rounded-full text-xl text-white"
                    style={{ backgroundColor: getAvatarColor(user.id) }}
                >
                    {user.login[0]?.toUpperCase()}
                </div>
                <div>
                    <p className="truncate text-sm font-medium text-white">{user.login}</p>
                    <p className="text-xs text-gray-400">{user.followers} подписчиков</p>
                </div>
            </Link>
            <FollowButton userId={user.id} relationship={user.relationship} isPrivate={user.isPrivate} />
        </div>
    );
}

export default UserTile;