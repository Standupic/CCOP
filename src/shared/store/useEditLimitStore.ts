import { create } from 'zustand';

import type { ModifyLimitDto } from '../model';

export type EditLimitFormDto = Pick<
    ModifyLimitDto,
    | 'sum'
    | 'count'
    | 'currency'
    | 'periodType'
    | 'periodLen'
    | 'operationSelectionCode'
    | 'operationSelection'
    | 'limitTypeCode'
    | 'limitPriorityInType'
    | 'reverseType'
    | 'comment'
    | 'cardId'
    | 'clientId'
    | 'productInstanceId'
    | 'groupCode'
    | 'holderId'
    | 'representativeId'
    | 'status'
    | 'limitId'
    | 'resetCounterResetTime'
    | 'resetUtilization'
>;

export interface EditLimitStore {
    filter?: EditLimitFormDto;
    setFilter: (filterValue: EditLimitFormDto) => void;
    resetFilter: () => void;
}

export const useEditLimitStore = create<EditLimitStore>((set) => ({
    setFilter: (filterValue) => set({ filter: filterValue }),
    resetFilter: () => set({ filter: undefined }),
}));
