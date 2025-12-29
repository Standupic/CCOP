import React from 'react';
import { Outlet } from 'react-router';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers';
import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { CardNumberPills } from '~/widgets/CardNumberPills';
import { LinkBack } from '~/widgets/LinkBack';

import * as Style from './CardDetailsPage.styles';

export const CardDetailsPage: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { cardId } = useParams();

    if (!cardId) {
        return <ErrorScreen />;
    }

    const tabs: WrHorizontalTabProps[] = [
        { text: 'Основная информация', tabId: routeUtils.createCardDetailsRoute(cardId) },
        { text: 'Лимиты', tabId: routeUtils.createCardDetailsLimitsRoute(cardId), disabled: true },
        { text: 'Операции', tabId: routeUtils.createCardDetailsOperationsRoute(cardId) },
    ];

    return (
        <Style.Box>
            <Style.BackLink>
                <LinkBack href={routeUtils.createRootRoute()} text='Результаты поиска' />
            </Style.BackLink>
            <Style.CardNumberWithBadges>
                <CardNumberPills />
            </Style.CardNumberWithBadges>
            <Style.Tabs>
                <WrHorizontalTabs
                    tabs={tabs}
                    onSelectTab={navigate}
                    defaultSelectedTabId={location.pathname ?? routeUtils.createCardDetailsRoute(cardId)}
                />
            </Style.Tabs>
            <Outlet />
        </Style.Box>
    );
};
