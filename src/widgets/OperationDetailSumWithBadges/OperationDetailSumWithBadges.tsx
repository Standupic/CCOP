import React from 'react';
import { useParams } from 'react-router-dom';
import { currencyCodeMapping } from 'src/shared/utils/mappingUtils';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { WrPill } from '~/shared/ui/AdmiralWrappers';
import { formatDate } from '~/shared/utils/dateUtils';

import * as Styles from './OperationDetailSumWithBadges.styles';

export const OperationDetailSumWithBadges = (): JSX.Element => {
    const { operationId } = useParams();
    const { data } = useGetOperationById(operationId);
    return (
        <Styles.Container>
            <Styles.Sum>{`${data?.transactionAmount?.value} ${currencyCodeMapping(data?.transactionAmount?.currency)}`}</Styles.Sum>
            <Styles.DateAndTime>{formatDate(data?.transactionLocalDateTime)}</Styles.DateAndTime>
            <Styles.Badges>
                {data?.isReversalTransaction ? (
                    <WrPill
                        backgroundColor='Warning/Warning 50 Main'
                        fontColor='Special/Static White'
                        text='Reversal'
                    />
                ) : null}
                {data?.isAdviceTransaction ? (
                    <WrPill backgroundColor='Warning/Warning 50 Main' fontColor='Special/Static White' text='Advice' />
                ) : null}
                {data?.transactionLifePhase ? (
                    <WrPill
                        backgroundColor='Primary/Primary 80'
                        fontColor='Special/Static White'
                        text={data?.transactionLifePhase}
                    />
                ) : null}
                {data?.transactionKind ? (
                    <WrPill
                        backgroundColor='Neutral/Neutral 40'
                        fontColor='Special/Static White'
                        text={data?.transactionKind}
                    />
                ) : null}
                {data?.terminal?.type ? (
                    <WrPill
                        backgroundColor='Neutral/Neutral 90'
                        fontColor='Special/Static White'
                        text={data?.terminal?.type}
                    />
                ) : null}
            </Styles.Badges>
        </Styles.Container>
    );
};
