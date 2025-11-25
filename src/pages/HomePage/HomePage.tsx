import type { FC } from 'react';
import React from 'react';
import { Outlet } from 'react-router';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAppContext } from 'src/shared/hooks/useAppContext';

import { useGetTask } from '~/shared/api/useGetTask';
import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers/WrHorizontalTabs';

import * as Style from './HomePage.styles';

const tabs: WrHorizontalTabProps[] = [
    { text: 'Карты', tabId: '/' },
    { text: 'Операции', tabId: '/operations', disabled: true },
] as const;

export const HomePage: FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { ermoState } = useAppContext();

    const { data } = useGetTask();

    if (!searchParams.get('task-id')) {
        if (data?.id && ermoState?.ermoProps?.startTask) {
            ermoState?.ermoProps?.startTask(Number(data?.id));
        }
    }

    return (
        <Style.Box>
            <WrHorizontalTabs tabs={tabs} onSelectTab={navigate} defaultSelectedTabId={location.pathname ?? '/'} />

            <Outlet />
        </Style.Box>
    );
};
