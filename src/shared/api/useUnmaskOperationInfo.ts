import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import { useOperationDetailsStore } from '../store/useOperationDetailsStore';
import { apiClient } from './client';

interface MutationFnProps {
    operationId?: string | undefined;
}

const useUnmaskOperationInfo = (): UseMutationResult<null, unknown, MutationFnProps, unknown> => {
    const [setIsInfoMasked] = useOperationDetailsStore((state) => [state.setIsInfoMasked]);
    const { publish } = useNotifications();

    const query = useMutation({
        mutationFn: ({ operationId }: MutationFnProps) => {
            return apiClient.unmaskOperationInfo(operationId);
        },
        onSuccess: async () => {
            setIsInfoMasked(false);
        },
        onError: () => {
            publish({
                id: `unmaskCardInfoError ${crypto.randomUUID()}`,
                message: `Не удалось размаскировать информацию по операции`,
                type: 'DANGER',
            });
        },
        cacheTime: Infinity,
        retry: false,
    });

    return query;
};

export default useUnmaskOperationInfo;
