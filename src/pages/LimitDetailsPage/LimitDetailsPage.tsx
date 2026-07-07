import { SystemEditOutline } from '@admiral-ds/icons';
import React, { useCallback } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import { useGetLimitDetails } from '~/shared/api/useGetLimitDetails';
import { WrButton } from '~/shared/ui/AdmiralWrappers';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';
import { LimitDetailsInfo } from '~/widgets/LimitDetailsInfo';
import { LimitDetailsPills } from '~/widgets/LimitDetailsPills';
import { LimitlModal } from '~/widgets/LimitModal';
import { LinkBack } from '~/widgets/LinkBack';

import * as Styles from './LimitDetailsPage.styles';

export const LimitDetailsPage: React.FC = () => {
    const { cardId, limitId } = useParams() as { cardId: string; limitId: string };

    const { data, isLoading, isError } = useGetLimitDetails({ limitId });
    const { data: cardData } = useGetCardDetails({ cardId });

    const [searchParams, setSearchParams] = useSearchParams();

    const setQueryParams = useCallback(
        (param: string, value: string) => {
            searchParams.set(param, value);
            setSearchParams(searchParams);
        },
        [searchParams, setSearchParams]
    );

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
                <WrButton
                    appearance='ghost'
                    dimension='s'
                    iconStart={<SystemEditOutline />}
                    onClick={() => setQueryParams('limitModal', limitId)}
                    disabled={cardData?.status !== 'ACTIVE'}
                >
                    Редактировать лимит
                </WrButton>
            </Styles.LinkBack>
            <Styles.LimitPills>
                <LimitDetailsPills data={data} />
            </Styles.LimitPills>
            <Styles.LimitInfo>
                <LimitDetailsInfo data={data} />
            </Styles.LimitInfo>
            <LimitlModal />
        </Styles.Container>
    );
};
