import { ServiceEyeCloseOutline, ServiceEyeOutline, SystemArrowsHorizontalOutline } from '@admiral-ds/icons';
import React, { useCallback, useMemo } from 'react';
import { Outlet } from 'react-router';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useCardDetailsStore } from 'src/shared/store/useCardDetailsStore';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import useUnmaskCardInfo from '~/shared/api/useUnmaskCardInfo';
import { WrButton, WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers';
import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { CardNumberPills } from '~/widgets/CardNumberPills';
import { CardStatusModal } from '~/widgets/CardStatusModal';
import { LinkBack } from '~/widgets/LinkBack';

import * as Style from './CardDetailsPage.styles';

export const CardDetailsPage: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { cardId } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const { data } = useGetCardDetails({ cardId });
    const { mutate } = useUnmaskCardInfo();

    const setParam = (id: string) => {
        searchParams.set('cardStatusModal', id);
        setSearchParams(searchParams);
    };

    const [isInfoMasked, toggleIsInfoMasked] = useCardDetailsStore((state) => [
        state.isInfoMasked,
        state.toggleIsInfoMasked,
    ]);

    const handleUnmask = useCallback(() => {
        if (isInfoMasked) {
            mutate({ cardId });
        } else {
            toggleIsInfoMasked();
        }
    }, [cardId, isInfoMasked, mutate, toggleIsInfoMasked]);

    const EyeIcon = useMemo(() => {
        if (isInfoMasked) {
            return <ServiceEyeCloseOutline />;
        }
        return <ServiceEyeOutline />;
    }, [isInfoMasked]);

    if (!cardId) {
        return <ErrorScreen />;
    }

    const tabs: WrHorizontalTabProps[] = [
        { text: 'Основная информация', tabId: routeUtils.createCardDetailsRoute(cardId, false) },
        { text: 'Лимиты', tabId: routeUtils.createCardDetailsLimitsRoute(cardId) },
        { text: 'Операции', tabId: routeUtils.createCardDetailsOperationsRoute(cardId, false) },
    ];

    return (
        <Style.Box>
            <Style.ButtonsContainer>
                <LinkBack href={routeUtils.createRootRoute()} text='Результаты поиска' />
                <Style.RightButtonsSection>
                    <WrButton iconStart={EyeIcon} appearance='ghost' dimension='s' onClick={() => handleUnmask()} />
                    <WrButton
                        onClick={() => setParam(cardId)}
                        iconStart={<SystemArrowsHorizontalOutline />}
                        appearance='ghost'
                        dimension='s'
                        disabled={data?.status === 'CLOSED'}
                    >
                        Сменить статус
                    </WrButton>
                </Style.RightButtonsSection>
            </Style.ButtonsContainer>
            <Style.CardNumberWithBadges>
                <CardNumberPills />
            </Style.CardNumberWithBadges>
            <Style.Tabs>
                <WrHorizontalTabs tabs={tabs} onSelectTab={navigate} defaultSelectedTabId={location.pathname} />
            </Style.Tabs>
            <Outlet />
            <CardStatusModal />
        </Style.Box>
    );
};
