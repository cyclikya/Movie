import { useState } from 'react';

type PosterProps = {
    src: string;
    title: string;
};

function Poster({ src, title }: PosterProps) {
    const [isBroken, setIsBroken] = useState(!src || src.includes('no-poster'));

    if (isBroken) {
        return (
            <div className="flex h-[340px] w-[225px] flex-none items-center justify-center rounded-xl bg-secondary text-5xl font-medium text-gray-500">
                {title[0]?.toUpperCase() ?? '?'}
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={title}
            onError={() => setIsBroken(true)}
            className="h-[340px] w-[225px] flex-none rounded-xl object-cover"
        />
    );
}

export default Poster;