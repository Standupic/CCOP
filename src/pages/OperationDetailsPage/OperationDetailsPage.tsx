import React from 'react';

import { LinkBack } from '~/widgets/LinkBack';
import { OperationDetailsMainInfo } from '~/widgets/OperationDetailsMainInfo';
import { OperationDetailsSecondaryInfo } from '~/widgets/OperationDetailsSecondaryInfo';
import { OperationDetailSumWithBadges } from '~/widgets/OperationDetailSumWithBadges';

import * as Style from './OperationDetailsPage.styles';

export const OperationDetailsPage = (): JSX.Element => {
    return (
        <Style.Box>
            <Style.BackLink>
                <LinkBack text='Результаты поиска' />
            </Style.BackLink>
            <Style.SumWithBadges>
                <OperationDetailSumWithBadges />
            </Style.SumWithBadges>
            <Style.MainInfo>
                <OperationDetailsMainInfo />
                <OperationDetailsSecondaryInfo />
            </Style.MainInfo>
        </Style.Box>
    );
};
