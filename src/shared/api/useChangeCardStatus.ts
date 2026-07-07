import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import type { SetCardStatusQueryDto } from '../model';
import { useCardSearchStore } from '../store/useCardSearchStore';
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
    const { publish } = useNotifications();
    const cardNum = useCardSearchStore((state) => state.cardNum);
    const query = useMutation({
        mutationFn: ({ cardId, body }: MutationFnProps) => {
            return apiClient.changeCardStatus(cardId, body);
        },
        onSuccess: async () => {
            publish({
                id: `changeStatusSuccess ${crypto.randomUUID()}`,
                message: `Статус карты успешно изменен`,
                type: 'SUCCESS',
            });
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CARDS_SEARCH, cardNum], refetchType: 'all' }),
                queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CARD_DETAILS], refetchType: 'all' }),
            ]);
            callbackFn();
        },
        onError: () => {
            publish({
                id: `changeStatusError ${crypto.randomUUID()}`,
                message: `Не удалось изменить статус карты`,
                type: 'DANGER',
            });
        },
        cacheTime: Infinity,
        retry: false,
    });

    return query;
};

export default useChangeCardStatus;
