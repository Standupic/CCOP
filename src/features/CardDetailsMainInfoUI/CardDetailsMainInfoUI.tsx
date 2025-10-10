import React from 'react';
import type { CardDetailDto } from 'src/shared/types/CardsApi.types';

import { WrSpinner } from '~/shared/ui/AdmiralWrappers';
import { CardDetailsHolderInfoCard } from '~/widgets/CardDetailsHolderInfo';
import { CardDetailsMainInfoCard } from '~/widgets/CardDetailsMainInfoCard';

import * as Styles from './CardDetailsMainInfoUI.styles';

interface CardDetailsMainInfoUIProps {
    data?: CardDetailDto;
    isFetching: boolean;
}

export const CardDetailsMainInfoUI: React.FC<CardDetailsMainInfoUIProps> = ({ data, isFetching }) => {
    if (isFetching) {
        return (
            <Styles.Loader>
                <WrSpinner dimension='xl' />
            </Styles.Loader>
        );
    }

    if (!data) {
        return <div>No data</div>;
    }

    return (
        <Styles.Box>
            <Styles.MainInfo>
                <CardDetailsMainInfoCard data={data} />
            </Styles.MainInfo>
            <Styles.HolderInfo>
                <CardDetailsHolderInfoCard data={data} />
            </Styles.HolderInfo>
        </Styles.Box>
    );
};
