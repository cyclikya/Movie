import { getStatusRibbon } from '@shared/lib/list-ribbon';

export function getListLabel(status?: string): string {
    return status ? getStatusRibbon(status)?.label ?? 'В список' : 'В список';
}

export const PLACEHOLDER_W = 208;
export const PLACEHOLDER_H = 304;
