import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import {
    OPERATION_LIFE_PHASE_MAPPING,
    TERMINAL_TYPE_MAPPING_BADGES,
    TRANSACTION_KIND_MAPPING,
} from 'src/shared/constants/uiMappings';
import { useOperationDetailsStore } from 'src/shared/store/useOperationDetailsStore';
import { currencyCodeMapping } from 'src/shared/utils/mappingUtils';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { WrHint, WrPill } from '~/shared/ui/AdmiralWrappers';
import { formatDate } from '~/shared/utils/dateUtils';
import { generateMaskedValue } from '~/shared/utils/stringUtils';

import * as Styles from './OperationDetailSumWithBadges.styles';

export const OperationDetailSumWithBadges = (): JSX.Element => {
    const { operationId } = useParams();
    const { data } = useGetOperationById(operationId);
    const [isInfoMasked] = useOperationDetailsStore((state) => [state.isInfoMasked]);

    const transactionAmmountAndCurrency = useMemo(() => {
        if (isInfoMasked) {
            return generateMaskedValue(data?.transactionAmount?.value);
        }
        return `${data?.transactionAmount?.value} ${currencyCodeMapping(data?.transactionAmount?.currency)}`;
    }, [data?.transactionAmount?.currency, data?.transactionAmount?.value, isInfoMasked]);

    const transactionLocalDateTime = useMemo(() => {
        if (isInfoMasked) {
            return generateMaskedValue(data?.transactionLocalDateTime);
        }
        return formatDate(data?.transactionLocalDateTime);
    }, [data?.transactionLocalDateTime, isInfoMasked]);

    return (
        <Styles.Container>
            <Styles.Sum>{transactionAmmountAndCurrency}</Styles.Sum>
            <Styles.DateAndTime>{transactionLocalDateTime}</Styles.DateAndTime>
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
                    <WrHint text={OPERATION_LIFE_PHASE_MAPPING[data?.transactionLifePhase]}>
                        <WrPill
                            backgroundColor='Primary/Primary 80'
                            fontColor='Special/Static White'
                            text={data?.transactionLifePhase}
                        />
                    </WrHint>
                ) : null}
                {data?.transactionKind ? (
                    <WrHint text={TRANSACTION_KIND_MAPPING[data?.transactionKind]}>
                        <WrPill
                            backgroundColor='Neutral/Neutral 40'
                            fontColor='Special/Static White'
                            text={data?.transactionKind}
                        />
                    </WrHint>
                ) : null}
                {data?.terminal?.type ? (
                    <WrHint text={TERMINAL_TYPE_MAPPING_BADGES[data?.terminal?.type]}>
                        <WrPill
                            backgroundColor='Neutral/Neutral 90'
                            fontColor='Special/Static White'
                            text={data?.terminal?.type}
                        />
                    </WrHint>
                ) : null}
            </Styles.Badges>
        </Styles.Container>
    );
};
