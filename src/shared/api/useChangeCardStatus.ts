import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { SetCardStatusQueryDto } from '../model';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

interface MutationFnProps {
    cardId?: string | undefined;
    body?: SetCardStatusQueryDto | undefined;
}

interface UseChangeCardStatusProps {
    callbackFn: () => void;
}

const useChangeCardStatus = ({
    callbackFn,
}: UseChangeCardStatusProps): UseMutationResult<null, unknown, MutationFnProps, unknown> => {
    const queryClient = useQueryClient();
    const query = useMutation({
        mutationFn: ({ cardId, body }: MutationFnProps) => {
            return apiClient.changeCardStatus(cardId, body);
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CARDS_SEARCH] });
            callbackFn();
        },
        cacheTime: Infinity,
        retry: false,
    });

    return query;
};

export default useChangeCardStatus;
