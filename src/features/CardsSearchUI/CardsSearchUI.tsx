import React from 'react';

import { CardsForm } from '~/widgets/CardsForm/CardsForm';
import { CardsTable } from '~/widgets/CardsTable';

export const CardsSearchUI = (): JSX.Element => {
    return (
        <>
            <CardsForm />
            <CardsTable />
        </>
    );
};
