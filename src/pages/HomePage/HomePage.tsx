import type { FC } from 'react';
import React, { useState } from 'react';

import { CardsSearchUI } from '~/features/CardsSearchUI';
import { OperationsSearchUI } from '~/features/OperationsSearchUI';
import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers/WrHorizontalTabs';

import * as Style from './HomePage.styles';

const tabs: WrHorizontalTabProps[] = [
    { text: 'Карты', tabId: '0' },
    { text: 'Операции', tabId: '1' },
] as const;

export const HomePage: FC = () => {
    const [selectedTab, setSelectedTab] = useState('0');
    console.log(process.env);
    return (
        <Style.Box>
            <WrHorizontalTabs tabs={tabs} onSelectTab={setSelectedTab} />
            {selectedTab === '0' ? <CardsSearchUI /> : <OperationsSearchUI />}
        </Style.Box>
    );
};
