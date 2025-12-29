import React from 'react';

import { OperationDetailsMainInfo } from '~/widgets/OperationDetailsMainInfo';
import { OperationDetailsSecondaryInfo } from '~/widgets/OperationDetailsSecondaryInfo';
import { OperationDetailSumWithBadges } from '~/widgets/OperationDetailSumWithBadges';

import * as Styles from './OperationDetailsUI.styles';

export const OperationDetailsUI: React.FC = () => {
    return (
        <>
            <Styles.SumWithBadges>
                <OperationDetailSumWithBadges />
            </Styles.SumWithBadges>
            <Styles.MainInfo>
                <OperationDetailsMainInfo />
                <OperationDetailsSecondaryInfo />
            </Styles.MainInfo>
        </>
    );
};
