import { ServiceEyeCloseOutline, ServiceEyeOutline } from '@admiral-ds/icons';
import React, { useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useOperationDetailsStore } from 'src/shared/store/useOperationDetailsStore';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import useUnmaskOperationInfo from '~/shared/api/useUnmaskOperationInfo';
import { WrButton } from '~/shared/ui/AdmiralWrappers';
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

    const [isInfoMasked, toggleIsInfoMasked] = useOperationDetailsStore((state) => [
        state.isInfoMasked,
        state.toggleIsInfoMasked,
    ]);

    const { mutate } = useUnmaskOperationInfo();

    const handleUnmask = useCallback(() => {
        if (isInfoMasked) {
            mutate({ operationId });
        } else {
            toggleIsInfoMasked();
        }
    }, [operationId, isInfoMasked, mutate, toggleIsInfoMasked]);

    const EyeIcon = useMemo(() => {
        if (isInfoMasked) {
            return <ServiceEyeCloseOutline />;
        }
        return <ServiceEyeOutline />;
    }, [isInfoMasked]);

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
        <Styles.OperationDetailsUIContainer>
            <Styles.UpperSection>
                <OperationDetailSumWithBadges />
                <Styles.RightSideButtonSection>
                    <WrButton iconStart={EyeIcon} appearance='ghost' dimension='s' onClick={() => handleUnmask()} />
                    <ReversalButton
                        id={operationId}
                        isReversalTransaction={data?.isReversalTransaction}
                        operationStatus={data?.operationStatus}
                        transactionKind={data?.transactionKind}
                        transactionClearingAmount={data.transactionClearingAmount}
                        appearance='secondary'
                    />
                </Styles.RightSideButtonSection>
            </Styles.UpperSection>
            <Styles.MainInfo>
                <OperationDetailsMainInfo />
                <OperationDetailsSecondaryInfo />
            </Styles.MainInfo>
            <ReversalModal />
        </Styles.OperationDetailsUIContainer>
    );
};
