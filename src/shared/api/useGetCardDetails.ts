import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { CardDetailDto } from '../model';
import { apiClient } from './client';

interface UseGetCardDetailsProps {
    cardId: string | undefined;
}

export const useGetCardDetails = ({ cardId }: UseGetCardDetailsProps): UseQueryResult<CardDetailDto, unknown> => {
    const query = useQuery({
        queryKey: ['cardDetails'],
        queryFn: async () => {
            const response = await apiClient.fetchCardDetailsById(cardId);
            return response;
        },
        enabled: !!cardId,
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    });

    return query;
};
