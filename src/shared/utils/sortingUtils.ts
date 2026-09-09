import { SortDirectionEnum } from '../model';

export type AdmiralSortDirection = 'asc' | 'desc' | 'initial';

export const mapAdmiralSortToDirection = (sort: Exclude<AdmiralSortDirection, 'initial'>): SortDirectionEnum => {
    return sort === 'asc' ? SortDirectionEnum.ASC : SortDirectionEnum.DESC;
};
