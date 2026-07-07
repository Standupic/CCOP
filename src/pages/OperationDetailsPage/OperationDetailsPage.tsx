import React from 'react';
import { useParams } from 'react-router-dom';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { OperationDetailsUI } from '~/features/OperationDetailsUI';
import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';
import { LinkBack } from '~/widgets/LinkBack';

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
                <LinkBack href={routeUtils.createOperationsRoute()} text='Результаты поиска' />
            </Style.BackLink>
            <OperationDetailsUI />
        </Style.Box>
    );
};
