import type { FC } from 'react';
import React from 'react';
import { Outlet } from 'react-router';
import { useLocation, useNavigate } from 'react-router-dom';

import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers/WrHorizontalTabs';

import * as Style from './HomePage.styles';

const tabs: WrHorizontalTabProps[] = [
    { text: 'Карты', tabId: '/' },
    { text: 'Операции', tabId: '/operations' },
] as const;

export const HomePage: FC = () => {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <Style.Box>
            <WrHorizontalTabs tabs={tabs} onSelectTab={navigate} defaultSelectedTabId={location.pathname ?? '/'} />

            <Outlet />
        </Style.Box>
    );
};
