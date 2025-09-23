import React from 'react';

import { WrPill, WrT } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './LimitDetailsPills.styles';

export const LimitDetailsPills = (): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.LimitName>
                <WrT font='Header/H6'>Снятие средств с карты</WrT>
            </Styles.LimitName>
            <Styles.LimitPills>
                <WrPill text='Активный' />
                <WrPill text='Общебанковский' />
                <WrPill text='На карту' />
            </Styles.LimitPills>
        </Styles.Container>
    );
};
