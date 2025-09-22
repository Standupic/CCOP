import React from 'react';

import { WrPill } from '~/shared/ui/AdmiralWrappers';

import * as Style from './CardNumberBadges.styles';

export const CardNumberBadges = (): JSX.Element => {
    return (
        <div>
            <div>Карта **** **** **** 7890</div>
            <Style.Badges>
                <WrPill text='Новая' />
                <WrPill text='Пластик' />
                <WrPill text='На изготовлении' />
            </Style.Badges>
        </div>
    );
};
