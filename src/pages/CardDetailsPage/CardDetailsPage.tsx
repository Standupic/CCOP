import { SystemArrowsHorizontalOutline } from '@admiral-ds/icons';
import React from 'react';
import { Outlet } from 'react-router';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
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

    const setParam = (id: string) => {
        searchParams.set('cardStatusModal', id);
        setSearchParams(searchParams);
    };

    if (!cardId) {
        return <ErrorScreen />;
    }

    const tabs: WrHorizontalTabProps[] = [
        { text: 'Основная информация', tabId: routeUtils.createCardDetailsRoute(cardId, false) },
        { text: 'Лимиты', tabId: routeUtils.createCardDetailsLimitsRoute(cardId), disabled: true },
        { text: 'Операции', tabId: routeUtils.createCardDetailsOperationsRoute(cardId, false) },
    ];

    return (
        <Style.Box>
            <Style.BackLink>
                <LinkBack href={routeUtils.createRootRoute()} text='Результаты поиска' />
                <WrButton
                    onClick={() => setParam(cardId)}
                    iconStart={<SystemArrowsHorizontalOutline />}
                    appearance='ghost'
                    dimension='s'
                    disabled={data?.status === 'CLOSED'}
                >
                    Сменить статус
                </WrButton>
            </Style.BackLink>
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
