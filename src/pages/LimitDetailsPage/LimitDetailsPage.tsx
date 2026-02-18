import React from 'react';
import { useParams } from 'react-router-dom';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useGetLimitDetails } from '~/shared/api/useGetLimitDetails';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';
import { LimitDetailsInfo } from '~/widgets/LimitDetailsInfo';
import { LimitDetailsPills } from '~/widgets/LimitDetailsPills';
import { LinkBack } from '~/widgets/LinkBack';

import * as Styles from './LimitDetailsPage.styles';

export const LimitDetailsPage: React.FC = () => {
    const { cardId, limitId } = useParams() as { cardId: string; limitId: string };

    const { data, isLoading, isError } = useGetLimitDetails({ limitId });

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (isError || !data) {
        return <ErrorScreen errorMessage='Ошибка при получении детальной информации по лимиту' />;
    }

    return (
        <Styles.Container>
            <Styles.LinkBack>
                <LinkBack href={routeUtils.createCardDetailsLimitsRoute(cardId)} text='Список лимитов' />
            </Styles.LinkBack>
            <Styles.LimitPills>
                <LimitDetailsPills data={data} />
            </Styles.LimitPills>
            <Styles.LimitInfo>
                <LimitDetailsInfo data={data} />
            </Styles.LimitInfo>
        </Styles.Container>
    );
};
