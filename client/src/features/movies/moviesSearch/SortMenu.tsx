import { ArrowUpDown } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { SORTS } from './moviesSearch.helper';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
} from '@/shared/ui/dropdown-menu';

type SortMenuProps = {
    value: string;
    onChange: (value: string) => void;
};

function SortMenu({ value, onChange }: SortMenuProps) {
    const label = SORTS.find((item) => item.value === value)?.label;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" className="h-11 w-48 gap-2" />}>
                <ArrowUpDown className="size-4" />
                {label}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
                    {SORTS.map((item) => (
                        <DropdownMenuRadioItem key={item.value} value={item.value}>
                            {item.label}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export default SortMenu;