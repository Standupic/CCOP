import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';
import { parse } from 'date-fns';

import type { FormsConfigurationDto, OperationFilterDto, OperationSearchResultDto } from '../model';
import type { OperationsFilterUI } from '../store/useOperationsSearchStore';
import { useOperationsSearchStore } from '../store/useOperationsSearchStore';
import { encryptRSA, MISSING_PUBLIC_KEY_ERROR } from '../utils/cryptoUtils';
import { dateWithoutOffset } from '../utils/dateUtils';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

const prepareOperationsFilter = (filter: OperationsFilterUI, pKey?: string): OperationFilterDto => {
    const resultFilter: OperationFilterDto = {};

    if (filter.period && filter.period.length > 0) {
        const dates = filter.period.split(' - ');
        resultFilter.from = dateWithoutOffset(parse(dates[0], 'dd.MM.yyyy', new Date())).toISOString();
        resultFilter.to = dateWithoutOffset(parse(dates[1], 'dd.MM.yyyy', new Date()), true).toISOString();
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
    if (filter.dpan && filter.dpan.length > 0) {
        const numericRegex = /^\d+$/;
        if (numericRegex.test(filter.dpan)) {
            resultFilter.dpan = encryptRSA(filter.dpan, pKey || '');
        } else {
            resultFilter.dpan = filter.dpan;
        }
    }
    if (filter.rrn && filter.rrn.length > 0) {
        resultFilter.rrn = filter.rrn;
    }

    return resultFilter;
};

export const useGetOperations = (): UseQueryResult<OperationSearchResultDto> => {
    const operationsStore = useOperationsSearchStore((state) => state);
    const queryClient = useQueryClient();
    const { publish } = useNotifications();
    const pKey = queryClient.getQueryData<FormsConfigurationDto>([QUERY_KEYS.ROLES])?.publicKey;

    const sortingStringified = JSON.stringify(operationsStore.sorting);

    return useQuery({
        queryKey: [
            QUERY_KEYS.OPERATIONS,
            sortingStringified,
            operationsStore.pagination.pageNumber,
            operationsStore.pagination.pageSize,
        ],
        queryFn: async () => {
            return await apiClient.fetchOperationsByFilter({
                filter: prepareOperationsFilter(operationsStore.filter, pKey),
                pagination: {
                    pageNumber: operationsStore.pagination.pageNumber,
                    pageSize: operationsStore.pagination.pageSize,
                },
                sort: operationsStore.sorting,
            });
        },
        onSuccess(data) {
            if (data?.pagination) operationsStore.setPagination(data?.pagination);
        },
        onError: (error) => {
            const isMissingPublicKey = error instanceof Error && error.message === MISSING_PUBLIC_KEY_ERROR;

            publish({
                id: `operationsSearchError ${crypto.randomUUID()}`,
                message: isMissingPublicKey ? error.message : `Не удалось выполнить поиск операций`,
                type: 'DANGER',
            });
        },
        onSettled: () => {
            operationsStore.setSearchEnabled(false);
        },
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: operationsStore.searchEnabled,
    });
};
