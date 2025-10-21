import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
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
import { useActiveParams } from 'src/shared/hooks/useActiveParams';

const tabs: WrHorizontalTabProps[] = [
    { text: 'Основная информация', tabId: 'details' },
    { text: 'Лимиты', tabId: 'limits' },
    { text: 'Операции', tabId: 'operations' },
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
        case 'details':
            return (
                <ErrorBoundary>
                    <CardDetailsMainInfoUI data={cardDetailsData} isFetching={isFetching} />
                </ErrorBoundary>
            );
        case 'limits':
            return <CardDetailsLimits />;
        case 'operations':
            return <div>Операции</div>;
    }

    return <div>Некорректный id для выбора табов - ({selectedTabId})</div>;
};

export const CardDetailsPage: React.FC = () => {
    const { activeTab, setActiveTab } = useActiveParams();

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
                <WrHorizontalTabs tabs={tabs} onSelectTab={setActiveTab} defaultSelectedTabId='details' />
            </Style.Tabs>
            <Style.MainInfo>
                <CardDetailsSelectedTab
                    selectedTabId={activeTab ?? 'details'}
                    cardDetailsData={data}
                    isFetching={isFetching}
                />
            </Style.MainInfo>
        </Style.Box>
    );
};
