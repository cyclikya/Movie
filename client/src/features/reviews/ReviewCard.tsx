import type { Review } from '@shared/api/reviews/reviews.model';
import { getAvatarColor } from '@/shared/lib/avatar-color';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';

function ReviewCard({ review }: { review: Review }) {
    return (
        <div className="rounded-xl border border-white/5 bg-card p-4">
            <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                    <AvatarFallback
                        style={{ backgroundColor: getAvatarColor(review.userId) }}
                        className="text-xs text-white"
                    >
                        {review.email?.[0]?.toUpperCase() ?? '?'}
                    </AvatarFallback>
                </Avatar>
                <span className="flex-1 truncate text-sm text-white">{review.email}</span>
                <span className="text-xs text-amber-300">★ {review.rating}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{review.text}</p>
        </div>
    );
}

export default ReviewCard;