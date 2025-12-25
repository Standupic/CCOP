import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import { parse } from 'date-fns';

import type { OperationFilterDto } from '../model';
import type { OperationsFilterUI } from '../store/useOperationsSearchStore';
import { useOperationsSearchStore } from '../store/useOperationsSearchStore';
import { dateWithoutOffset } from '../utils/dateUtils';
import type { OperationSearchResult } from './client';
import { apiClient } from './client';

const prepareOperationsFilter = (filter: OperationsFilterUI): OperationFilterDto => {
    const resultFilter: OperationFilterDto = {};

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

export const useGetOperations = (): UseQueryResult<OperationSearchResult> => {
    const operationsStore = useOperationsSearchStore((state) => state);

    return useQuery({
        queryKey: ['cardDetailsOperations'],
        queryFn: async () => {
            return await apiClient.fetchOperationsByFilter({
                filter: prepareOperationsFilter(operationsStore.filter),
                pagination: {
                    pageNumber: operationsStore.pagination.pageNumber,
                    pageSize: operationsStore.pagination.pageSize,
                },
                sort: undefined,
            });
        },
        onSettled: (data) => {
            if (data?.pagination) operationsStore.setPagination(data?.pagination);
            operationsStore.setSearchEnabled(false);
        },
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: operationsStore.searchEnabled,
    });
};
