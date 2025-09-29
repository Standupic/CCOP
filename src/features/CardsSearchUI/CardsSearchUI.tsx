import React from 'react';

import { useCardsSearch } from '~/shared/api/useCardsSearch';
import { CardsForm } from '~/widgets/CardsForm/CardsForm';
import { CardsTable } from '~/widgets/CardsTable';

import * as Styles from './CardsSearchUI.styles';

export const CardsSearchUI = (): JSX.Element => {
    const { mutate, data, isPending } = useCardsSearch();
    return (
        <Styles.Container>
            <CardsForm CardsSearchMutateFn={mutate} loading={isPending} />
            <CardsTable data={data} loading={isPending} />
        </Styles.Container>
    );
};
