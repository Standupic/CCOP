import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import { useCardDetailsStore } from '../store/useCardDetailsStore';
import { apiClient } from './client';

interface MutationFnProps {
    cardId?: string | undefined;
}

const useUnmaskCardInfo = (): UseMutationResult<null, unknown, MutationFnProps, unknown> => {
    const [setIsInfoMasked] = useCardDetailsStore((state) => [state.setIsInfoMasked]);
    const { publish } = useNotifications();

    const query = useMutation({
        mutationFn: ({ cardId }: MutationFnProps) => {
            return apiClient.unmaskCardInfo(cardId);
        },
        onSuccess: async () => {
            setIsInfoMasked(false);
        },
        onError: () => {
            publish({
                id: `unmaskCardInfoError ${crypto.randomUUID()}`,
                message: `Не удалось размаскировать информацию по карте`,
                type: 'DANGER',
            });
        },
        cacheTime: Infinity,
        retry: false,
    });

    return query;
};

export default useUnmaskCardInfo;
