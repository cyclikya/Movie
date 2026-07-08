import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { getAvatarColor } from '@/shared/lib/avatar-color';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import type { UserListItem } from '@shared/api/users/users.model';

type UserCardProps = {
    user: UserListItem;
    subtitle?: string;
    action?: ReactNode;
};

function UserCard({ user, subtitle, action }: UserCardProps) {
    return (
        <div className="flex items-center gap-3 rounded-xl bg-card p-3">
            <Link to={`/users/${user.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                <Avatar>
                    <AvatarFallback style={{ backgroundColor: getAvatarColor(user.id) }} className="text-white">
                        {user.login[0]?.toUpperCase()}
                    </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">{user.login}</p>
                    {subtitle && <p className="truncate text-xs text-gray-400">{subtitle}</p>}
                </div>
            </Link>
            {action}
        </div>
    );
}

export default UserCard;