import React from 'react';
import { useParams } from 'react-router-dom';

import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { OperationDetailsMainInfo } from '~/widgets/OperationDetailsMainInfo';
import { OperationDetailsSecondaryInfo } from '~/widgets/OperationDetailsSecondaryInfo';
import { OperationDetailSumWithBadges } from '~/widgets/OperationDetailSumWithBadges';
import { ReversalButton } from '~/widgets/ReversalButton';
import { ReversalModal } from '~/widgets/ReversalModal';

import * as Styles from './OperationDetailsUI.styles';

export const OperationDetailsUI: React.FC = () => {
    const { operationId } = useParams();

    if (!operationId) {
        return <ErrorScreen errorMessage='Не удалось получить айди операции' />;
    }
    return (
        <>
            <Styles.SumWithBadges>
                <OperationDetailSumWithBadges />
                <ReversalButton id={operationId} appearance='secondary' />
            </Styles.SumWithBadges>
            <Styles.MainInfo>
                <OperationDetailsMainInfo />
                <OperationDetailsSecondaryInfo />
            </Styles.MainInfo>
            <ReversalModal />
        </>
    );
};
