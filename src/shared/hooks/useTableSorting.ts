import { useCallback } from 'react';

import type { SortDirectionEnum, SortingDto } from '../model';
import type { AdmiralSortDirection } from '../utils/sortingUtils';
import { mapAdmiralSortToDirection } from '../utils/sortingUtils';

export interface TableSortingHandlers {
    sorting?: SortingDto[];
    setSorting: (sortBy: string, sortDirection?: SortDirectionEnum) => void;
    resetSorting: () => void;
    setSearchEnabled: (value: boolean) => void;
}

interface UseTableSortingResult {
    sorting?: SortingDto[];
    onSortChange: (sortObj: { name: string; sort: AdmiralSortDirection }) => void;
}

export const useTableSorting = ({
    sorting,
    setSorting,
    resetSorting,
    setSearchEnabled,
}: TableSortingHandlers): UseTableSortingResult => {
    const onSortChange = useCallback(
        ({ name, sort }: { name: string; sort: AdmiralSortDirection }) => {
            if (sort === 'initial') {
                resetSorting();
            } else {
                setSorting(name, mapAdmiralSortToDirection(sort));
            }
            setSearchEnabled(true);
        },
        [resetSorting, setSearchEnabled, setSorting]
    );

    return { sorting, onSortChange };
};
