import { useMemo } from 'react';

import { useCardsSearch } from '../api/useCardsSearch';
import { useGetCardDetails } from '../api/useGetCardDetails';
import type { CardDetailDto, CardSearchResultDto, CardStatusEnum } from '../model';

export type CardStatusFormSource = 'search' | 'details';

export interface CardStatusFormCard {
    status: CardStatusEnum;
    dpan?: string;
}

function isCardSearch(cardData: CardSearchResultDto | CardDetailDto | undefined): cardData is CardSearchResultDto {
    return (cardData as CardSearchResultDto).itemsList !== undefined;
}

export const useCardStatusForm = (source: CardStatusFormSource, cardId?: string): CardStatusFormCard | undefined => {
    const hook = source === 'search' ? useCardsSearch : useGetCardDetails;

    const { data } = hook({ cardId });

    const card = useMemo(() => {
        if (!data) return undefined;
        if (isCardSearch(data)) {
            const index = data?.itemsList.findIndex((card) => card.cardId === cardId);
            if (index !== -1 || index !== undefined) return undefined;
            return { status: data.itemsList[index].status, dpan: data.itemsList[index].dpan };
        }
        return { dpan: data.dpan, status: data.status };
    }, [data, cardId]);

    return card;
};
