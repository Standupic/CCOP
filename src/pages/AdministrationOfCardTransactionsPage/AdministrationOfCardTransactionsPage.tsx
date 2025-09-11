import type { FC } from 'react';
import React, { useState } from 'react';

import { CardsSearchUI } from '~/features/CardsSearchUI';
import { OperationsSearchUI } from '~/features/OperationsSearchUI';
import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers/WrHorizontalTabs';

import * as Style from './AdministrationOfCardTransactionsPage.styles';

const tabs: WrHorizontalTabProps[] = [
    { text: 'Карты', tabId: '0' },
    { text: 'Операции', tabId: '1' },
] as const;

export const AdministrationOfCardTransactionsPage: FC = () => {
    const [selectedTab, setSelectedTab] = useState('0');
    return (
        <Style.Box>
            <WrHorizontalTabs tabs={tabs} onSelectTab={setSelectedTab} />
            {selectedTab === '0' ? <CardsSearchUI /> : <OperationsSearchUI />}
        </Style.Box>
    );
};
