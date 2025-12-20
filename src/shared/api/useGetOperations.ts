import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import { parse } from 'date-fns';

import { useOperationsSearchStore } from '../store/useOperationsSearchStore';
import type { OperationsSearchResult } from '../types/OperationsApi.types';
import { dateWithoutOffset } from '../utils/dateUtils';
import { apiClient } from './client';

export const useGetOperations = (): UseQueryResult<OperationsSearchResult> => {
    const operationsStore = useOperationsSearchStore((state) => state);

    const dates = operationsStore.filter.date ? operationsStore.filter.date.split(' - ') : [];

    const dateFrom = dateWithoutOffset(parse(dates[0], 'dd.MM.yyyy', new Date()));
    const dateTo = dateWithoutOffset(parse(dates[1], 'dd.MM.yyyy', new Date()));
    dateTo.setUTCHours(23, 59, 59, 999);

    return useQuery({
        queryKey: ['cardDetailsOperations', operationsStore.filter],
        queryFn: async () => {
            return await apiClient.fetchOperationsByFilter({
                filter: {
                    from: dateFrom.toISOString(),
                    to: dateTo.toISOString(),
                    accountNumber: operationsStore.filter.accountNumber,
                    arn: operationsStore.filter.arn,
                    authorizationCode: operationsStore.filter.authorizationCode,
                    pan: operationsStore.filter.pan,
                    rrn: operationsStore.filter.rrn,
                },
                pagination: operationsStore.pagination,
                sort: undefined,
            });
        },
        onSettled: () => operationsStore.setSearchEnabled(false),
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: operationsStore.searchEnabled,
    });
};
