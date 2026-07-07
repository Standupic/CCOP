import React from 'react';

import { CardsForm } from '~/widgets/CardsForm/CardsForm';
import { CardsTable } from '~/widgets/CardsTable';

import * as Styles from './CardsSearchUI.styles';

export const CardsSearchUI = (): JSX.Element => {
    return (
        <Styles.Container>
            <CardsForm />
            <CardsTable />
        </Styles.Container>
    );
};
