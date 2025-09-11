import React from 'react';

import { CardDetailsHolderInfoCard } from '~/widgets/CardDetailsHolderInfo';
import { CardDetailsMainInfoCard } from '~/widgets/CardDetailsMainInfoCard';

import * as Styles from './CardDetailsSelectedTab.styles';

interface CardDetailsSelectedTabProps {
    selectedTabId: string;
}

export const CardDetailsSelectedTab = ({ selectedTabId }: CardDetailsSelectedTabProps): JSX.Element => {
    switch (selectedTabId) {
        case '0':
            return (
                <Styles.Box>
                    <Styles.MainInfo>
                        <CardDetailsMainInfoCard />
                    </Styles.MainInfo>
                    <Styles.HolderInfo>
                        <CardDetailsHolderInfoCard />
                    </Styles.HolderInfo>
                </Styles.Box>
            );
        case '1':
            return <div>Лимиты</div>;
        case '2':
            return <div>Операции</div>;
    }

    return <div>Error</div>;
};
