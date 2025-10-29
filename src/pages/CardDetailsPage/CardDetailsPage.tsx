import React from 'react';
import { useParams } from 'react-router-dom';
import { useActiveParams } from 'src/shared/hooks/useActiveParams';
import type { CardDetailDto } from 'src/shared/types/CardsApi.types';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { CardDetailsLimits } from '~/features/CardDetailsLimits';
import { CardDetailsMainInfoUI } from '~/features/CardDetailsMainInfoUI';
import { CardDetailsOperations } from '~/features/CardDetailsOperations';
import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import { WrHorizontalTabs } from '~/shared/ui/AdmiralWrappers';
import type { WrHorizontalTabProps } from '~/shared/ui/AdmiralWrappers/WrHorizontalTab';
import { ErrorBoundary } from '~/shared/ui/ErrorBoundary';
import { CardNumberPills } from '~/widgets/CardNumberPills';
import { LinkBack } from '~/widgets/LinkBack';

import * as Style from './CardDetailsPage.styles';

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
            return <CardDetailsOperations />;
    }

    return <div>Некорректный id для выбора табов - ({selectedTabId})</div>;
};

export const CardDetailsPage: React.FC = () => {
    const { activeTab, setActiveTab } = useActiveParams('details');

    const { cardId } = useParams();
    const { data, isFetching } = useGetCardDetails({ cardId });

    return (
        <Style.Box>
            <Style.BackLink>
                <LinkBack href={routeUtils.createRootUrl()} text='Результаты поиска' />
            </Style.BackLink>
            <Style.CardNumberWithBadges>
                <CardNumberPills
                    maskedCardNumber={data?.maskedPan}
                    cardStatus={data?.status}
                    plastics={data?.plastics}
                />
            </Style.CardNumberWithBadges>
            <Style.Tabs>
                <WrHorizontalTabs tabs={tabs} onSelectTab={setActiveTab} defaultSelectedTabId={activeTab} />
            </Style.Tabs>
            <Style.MainInfo>
                <CardDetailsSelectedTab selectedTabId={activeTab} cardDetailsData={data} isFetching={isFetching} />
            </Style.MainInfo>
        </Style.Box>
    );
};
