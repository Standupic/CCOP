import React from 'react';
import { useParams } from 'react-router-dom';

import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import { WrSpinner } from '~/shared/ui/AdmiralWrappers';
import { CardDetailsHolderInfoCard } from '~/widgets/CardDetailsHolderInfo';
import { CardDetailsMainInfoCard } from '~/widgets/CardDetailsMainInfoCard';

import * as Styles from './CardDetailsMainInfoUI.styles';

export const CardDetailsMainInfoUI: React.FC = () => {
    const { cardId } = useParams();
    const { data, isFetching } = useGetCardDetails({ cardId });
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
