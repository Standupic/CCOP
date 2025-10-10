import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import type { CardDetailDto } from 'src/shared/types/CardsApi.types';

import { CardDetailsLimits } from '~/features/CardDetailsLimits';
import { CardDetailsMainInfoUI } from '~/features/CardDetailsMainInfoUI';
import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import { WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers';
import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { ErrorBoundary } from '~/shared/ui/ErrorBoundary';
import { CardNumberPills } from '~/widgets/CardNumberPills';
import { LinkBack } from '~/widgets/LinkBack';

import * as Style from './CardDetailsPage.styles';

const tabs: WrHorizontalTabProps[] = [
    { text: 'Основная информация', tabId: '0' },
    { text: 'Лимиты', tabId: '1' },
    { text: 'Операции', tabId: '2' },
] as const;

interface CardDetailsSelectedTabProps {
    selectedTabId: string;
    cardDetailsData?: CardDetailDto;
    isFetching: boolean;
}

const CardDetailsSelectedTab = ({
    selectedTabId,
    cardDetailsData,
    isFetching,
}: CardDetailsSelectedTabProps): JSX.Element => {
    switch (selectedTabId) {
        case '0':
            return (
                <ErrorBoundary>
                    <CardDetailsMainInfoUI data={cardDetailsData} isFetching={isFetching} />
                </ErrorBoundary>
            );
        case '1':
            return <CardDetailsLimits />;
        case '2':
            return <div>Операции</div>;
    }

    return <div>Некорректный id для выбора табов - ({selectedTabId})</div>;
};

export const CardDetailsPage: React.FC = () => {
    const [selectedTab, setSelectedTab] = useState('0');
    const { cardId } = useParams();
    const { data, isFetching } = useGetCardDetails({ cardId });

    return (
        <Style.Box>
            <Style.BackLink>
                <LinkBack text='Результаты поиска' />
            </Style.BackLink>
            <Style.CardNumberWithBadges>
                <CardNumberPills
                    maskedCardNumber={data?.maskedPan}
                    cardStatus={data?.status}
                    plastics={data?.plastics}
                />
            </Style.CardNumberWithBadges>
            <Style.Tabs>
                <WrHorizontalTabs tabs={tabs} onSelectTab={setSelectedTab} />
            </Style.Tabs>
            <Style.MainInfo>
                <CardDetailsSelectedTab selectedTabId={selectedTab} cardDetailsData={data} isFetching={isFetching} />
            </Style.MainInfo>
        </Style.Box>
    );
};
