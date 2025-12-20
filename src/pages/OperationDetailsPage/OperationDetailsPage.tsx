import React from 'react';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { LinkBack } from '~/widgets/LinkBack';
import { OperationDetailsMainInfo } from '~/widgets/OperationDetailsMainInfo';
import { OperationDetailsSecondaryInfo } from '~/widgets/OperationDetailsSecondaryInfo';
import { OperationDetailSumWithBadges } from '~/widgets/OperationDetailSumWithBadges';

import * as Style from './OperationDetailsPage.styles';

export const OperationDetailsPage: React.FC = () => {
    return (
        <Style.Box>
            <Style.BackLink>
                <LinkBack href={routeUtils.createOperationsUrl()} text='Результаты поиска' />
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
