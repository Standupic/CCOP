import React, { useState } from 'react';

import { CardDetailsSelectedTab } from '~/features/CardDetailsSelectedTab';
import { WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers';
import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { CardNumberPills } from '~/widgets/CardNumberPills';
import { LinkBack } from '~/widgets/LinkBack';

import * as Style from './CardDetailsPage.styles';

const tabs: WrHorizontalTabProps[] = [
    { text: 'Основная информация', tabId: '0' },
    { text: 'Лимиты', tabId: '1' },
    { text: 'Операции', tabId: '2' },
] as const;

export const CardDetailsPage = (): JSX.Element => {
    const [selectedTab, setSelectedTab] = useState('0');
    return (
        <Style.Box>
            <Style.BackLink>
                <LinkBack text='Результаты поиска' />
            </Style.BackLink>
            <Style.CardNumberWithBadges>
                <CardNumberPills />
            </Style.CardNumberWithBadges>
            <Style.Tabs>
                <WrHorizontalTabs tabs={tabs} onSelectTab={setSelectedTab} />
            </Style.Tabs>
            <Style.MainInfo>
                <CardDetailsSelectedTab selectedTabId={selectedTab} />
            </Style.MainInfo>
        </Style.Box>
    );
};
