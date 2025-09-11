import React from 'react';

import { WrPill } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './OperationDetailSumWithBadges.styles';

export const OperationDetailSumWithBadges = (): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.Sum>1 000 000 RUB</Styles.Sum>
            <Styles.DateAndTime>12.12.2025 12:30:40</Styles.DateAndTime>
            <Styles.Badges>
                <WrPill text='Reversal' color='Grey' />
                <WrPill text='Auth' color='Blue' />
                <WrPill text='GoodsWithCashback' color='Grey' />
                <WrPill text='ATM' color='Grey' />
            </Styles.Badges>
        </Styles.Container>
    );
};
