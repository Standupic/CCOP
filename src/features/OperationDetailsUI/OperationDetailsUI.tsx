import React from 'react';
import { useParams } from 'react-router-dom';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';
import { OperationDetailsMainInfo } from '~/widgets/OperationDetailsMainInfo';
import { OperationDetailsSecondaryInfo } from '~/widgets/OperationDetailsSecondaryInfo';
import { OperationDetailSumWithBadges } from '~/widgets/OperationDetailSumWithBadges';
import { ReversalButton } from '~/widgets/ReversalButton';
import { ReversalModal } from '~/widgets/ReversalModal';

import * as Styles from './OperationDetailsUI.styles';

export const OperationDetailsUI: React.FC = () => {
    const { operationId } = useParams();
    const { data, isLoading, isError } = useGetOperationById(operationId);

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (!operationId) {
        return <ErrorScreen errorMessage='Не удалось получить айди операции' />;
    }

    if (isError) {
        return <ErrorScreen errorMessage='Ошибка во время запроса детальной информации по операции' />;
    }

    return (
        <>
            <Styles.SumWithBadges>
                <OperationDetailSumWithBadges />
                <ReversalButton
                    id={operationId}
                    isReversalTransaction={data?.isReversalTransaction}
                    operationStatus={data?.operationStatus}
                    transactionKind={data?.transactionKind}
                    transactionClearingAmount={data.transactionClearingAmount}
                    appearance='secondary'
                />
            </Styles.SumWithBadges>
            <Styles.MainInfo>
                <OperationDetailsMainInfo />
                <OperationDetailsSecondaryInfo />
            </Styles.MainInfo>
            <ReversalModal />
        </>
    );
};
