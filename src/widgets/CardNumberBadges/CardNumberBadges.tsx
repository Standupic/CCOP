import React from 'react';

import { WrPill } from '~/shared/ui/AdmiralWrappers';

import * as Style from './CardNumberBadges.styles';

export const CardNumberBadges = (): JSX.Element => {
    return (
        <div>
            <div>Карта **** **** **** 7890</div>
            <Style.Badges>
                <WrPill text='Новая' color='Blue' />
                <WrPill text='Пластик' color='Purple' icon='check' />
                <WrPill text='На изготовлении' />
            </Style.Badges>
        </div>
    );
};
