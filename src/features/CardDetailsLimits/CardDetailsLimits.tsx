import React from 'react';

import { CardDetailsLimitsTable } from '~/widgets/CardDetailsLimitsTable';

import * as Styles from './CardDetailsLimits.styles';

export const CardDetailsLimits = (): JSX.Element => {
    return (
        <Styles.Container>
            <CardDetailsLimitsTable />
        </Styles.Container>
    );
};
