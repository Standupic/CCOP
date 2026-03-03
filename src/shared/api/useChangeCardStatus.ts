import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import type { SetCardStatusQueryDto } from '../model';
import { apiClient } from './client';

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
    const query = useMutation({
        mutationFn: ({ cardId, body }: MutationFnProps) => {
            return apiClient.changeCardStatus(cardId, body);
        },
        onSettled: callbackFn,
        cacheTime: Infinity,
        retry: false,
    });

    return query;
};

export default useChangeCardStatus;
