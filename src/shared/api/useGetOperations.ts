import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import { useOperationsSearchStore } from '../store/useOperationsSearchStore';
import type { OperationsSearchResult } from '../types/OperationsApi.types';
import { apiClient } from './client';

export const useGetOperations = (): UseQueryResult<OperationsSearchResult> => {
    const operationsFilterStore = useOperationsSearchStore((state) => state);
    return useQuery({
        queryKey: ['cardDetailsOperations', operationsFilterStore.filter],
        queryFn: async () => {
            return await apiClient.fetchOperationsByFilter({
                filter: {
                    from: operationsFilterStore.filter.date ?? '',
                    to: operationsFilterStore.filter.date ?? '',
                    accountNumber: operationsFilterStore.filter.accountNumber,
                    arn: operationsFilterStore.filter.arn ?? '',
                    authorizationCode: operationsFilterStore.filter.authorizationCode ?? '',
                    pan: operationsFilterStore.filter.pan ?? '',
                    rrn: operationsFilterStore.filter.rrn ?? '',
                },
                pagination: undefined,
                sort: undefined,
            });
        },
        onSettled: () => operationsFilterStore.setSearchEnabled(false),
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: operationsFilterStore.searchEnabled,
    });
};
