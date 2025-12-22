import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import { parse } from 'date-fns';

import type { OperationsFilterUI } from '../store/useOperationsSearchStore';
import { useOperationsSearchStore } from '../store/useOperationsSearchStore';
import type { OperationsFilterDto, OperationsSearchResult } from '../types/OperationsApi.types';
import { dateWithoutOffset } from '../utils/dateUtils';
import { apiClient } from './client';

const prepareOperationsFilter = (filter: OperationsFilterUI): OperationsFilterDto => {
    const resultFilter: OperationsFilterDto = {};

    if (filter.date && filter.date.length > 0) {
        const dates = filter.date.split(' - ');
        resultFilter.from = dateWithoutOffset(parse(dates[0], 'dd.MM.yyyy', new Date())).toISOString();
        const dateTo = dateWithoutOffset(parse(dates[1], 'dd.MM.yyyy', new Date()));
        dateTo.setUTCHours(23, 59, 59, 999);
        resultFilter.to = dateTo.toISOString();
    }

    if (filter.accountNumber && filter.accountNumber.length > 0) {
        resultFilter.accountNumber = filter.accountNumber;
    }
    if (filter.arn && filter.arn.length > 0) {
        resultFilter.arn = filter.arn;
    }
    if (filter.authorizationCode && filter.authorizationCode.length > 0) {
        resultFilter.authorizationCode = filter.authorizationCode;
    }
    if (filter.pan && filter.pan.length > 0) {
        resultFilter.pan = filter.pan;
    }
    if (filter.rrn && filter.rrn.length > 0) {
        resultFilter.rrn = filter.rrn;
    }

    return resultFilter;
};

export const useGetOperations = (): UseQueryResult<OperationsSearchResult> => {
    const operationsStore = useOperationsSearchStore((state) => state);

    return useQuery({
        queryKey: ['cardDetailsOperations', operationsStore.filter],
        queryFn: async () => {
            return await apiClient.fetchOperationsByFilter({
                filter: prepareOperationsFilter(operationsStore.filter),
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
