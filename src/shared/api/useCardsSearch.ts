import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import type { CardFilterDto, CardSearchResultDto, FormsConfigurationDto } from '../model';
import { useCardDetailsLimitsStore } from '../store/useCardDetailsLimitsStore';
import { useCardDetailsStore } from '../store/useCardDetailsStore';
import type { CardsFilterUI } from '../store/useCardSearchStore';
import { useCardSearchStore } from '../store/useCardSearchStore';
import { MISSING_PUBLIC_KEY_ERROR } from '../utils/cryptoUtils';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const prepareCardsFilter = (filter: CardsFilterUI): CardFilterDto => {
    const result: CardFilterDto = {};

    if (filter.dpan.length > 0) {
        result.dpan = filter.dpan;
    }
    if (filter.tin.length > 0) {
        result.tin = filter.tin;
    }
    if (filter.accountNumber.length > 0) {
        result.accountNumber = filter.accountNumber;
    }

    return result;
};

export const useCardsSearch = (): UseQueryResult<CardSearchResultDto, unknown> => {
    const [filter, pagination, setPagination, searchEnabled, setSearchEnabled] = useCardSearchStore((state) => [
        state.filter,
        state.pagination,
        state.setPagination,
        state.searchEnabled,
        state.setSearchEnabled,
    ]);
    const [resetLimitsFilter, setLimitsSearchEnabled, resetLimitsPagination] = useCardDetailsLimitsStore((state) => [
        state.resetFilter,
        state.setSearchEnabled,
        state.resetPagination,
    ]);
    const [setIsInfoMasked] = useCardDetailsStore((state) => [state.setIsInfoMasked]);
    const queryClient = useQueryClient();
    const { publish } = useNotifications();
    const filterStringified = JSON.stringify(prepareCardsFilter(filter));

    const query = useQuery({
        queryKey: [QUERY_KEYS.CARDS_SEARCH, filterStringified, pagination.pageNumber, pagination.pageSize],
        queryFn: async () => {
            const pKey = queryClient.getQueryData<FormsConfigurationDto>([QUERY_KEYS.ROLES])?.publicKey;

            return apiClient.searchCards(prepareCardsFilter(filter), pagination, pKey);
        },
        onSuccess: async (data) => {
            if (data?.pagination) {
                setPagination(data.pagination);
            }

            resetLimitsFilter();
            resetLimitsPagination();
            queryClient.removeQueries({ queryKey: [QUERY_KEYS.LIMITS] });
            queryClient.removeQueries({ queryKey: [QUERY_KEYS.LIMIT_DETAILS] });
            queryClient.removeQueries({ queryKey: [QUERY_KEYS.OPERATIONS_CARD_DETAILS] });
            queryClient.removeQueries({ queryKey: [QUERY_KEYS.CARD_DETAILS] });
            queryClient.removeQueries({
                predicate: (query) => {
                    return (
                        query.queryKey[0] === QUERY_KEYS.CARDS_SEARCH &&
                        (query.queryKey[1] !== filterStringified ||
                            query.queryKey[2] !== pagination.pageNumber ||
                            query.queryKey[3] !== pagination.pageSize)
                    );
                },
            });
            setLimitsSearchEnabled(true);
            setIsInfoMasked(true);
        },
        onError: (error) => {
            const isMissingPublicKey = error instanceof Error && error.message === MISSING_PUBLIC_KEY_ERROR;

            publish({
                id: `cardsSearchError ${crypto.randomUUID()}`,
                message: isMissingPublicKey ? error.message : `Не удалось выполнить поиск карт`,
                type: 'DANGER',
            });
        },
        onSettled: () => {
            setSearchEnabled(false);
        },
        retry: false,
        enabled: searchEnabled,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    });

    return query;
};
