import type { UseQueryResult } from '@tanstack/react-query';
import type { StoreApi, UseBoundStore } from 'zustand';

import { useGetOperations } from '../api/useGetOperations';
import { useGetOperationsCardDetails } from '../api/useGetOperationsCardDetails';
import type { OperationSearchResultDto } from '../model';
import type { CardDetailsOperationsStore } from '../store/useCardDetailsOperationsStore';
import { useCardDetailsOperationsStore } from '../store/useCardDetailsOperationsStore';
import type { OperationsSearchFilterStore } from '../store/useOperationsSearchStore';
import { useOperationsSearchStore } from '../store/useOperationsSearchStore';

export const useOperationsTableQuery = (): (() => UseQueryResult<OperationSearchResultDto>) => {
    if (document.location.pathname.includes('cardDetails')) return useGetOperationsCardDetails;
    return useGetOperations;
};

export const useOperationsTableStore = (): UseBoundStore<
    StoreApi<OperationsSearchFilterStore | CardDetailsOperationsStore>
> => {
    if (document.location.pathname.includes('cardDetails')) return useCardDetailsOperationsStore;
    return useOperationsSearchStore;
};
