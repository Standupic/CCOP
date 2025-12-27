import React from 'react';
import { useParams } from 'react-router-dom';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';
import { LinkBack } from '~/widgets/LinkBack';
import { OperationDetailsMainInfo } from '~/widgets/OperationDetailsMainInfo';
import { OperationDetailsSecondaryInfo } from '~/widgets/OperationDetailsSecondaryInfo';
import { OperationDetailSumWithBadges } from '~/widgets/OperationDetailSumWithBadges';

import * as Style from './OperationDetailsPage.styles';

export const OperationDetailsPage: React.FC = () => {
    const { operationId } = useParams();
    const { isError, isLoading } = useGetOperationById(operationId);

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (isError) {
        return <ErrorScreen errorMessage='Ошибка при запросе детальной информации' />;
    }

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
