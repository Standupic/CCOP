import React from 'react';

import { WrPill, WrT } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardNumberPills.styles';

export const CardNumberPills = (): JSX.Element => {
    return (
        <Styles.Container>
            <WrT font='Header/H6'>Карта **** **** **** 7890</WrT>
            <Styles.Pills>
                <WrPill text='Новая' />
                <WrPill text='Пластик' />
                <WrPill text='На изготовлении' />
            </Styles.Pills>
        </Styles.Container>
    );
};
