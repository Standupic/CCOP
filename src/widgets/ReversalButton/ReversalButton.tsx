import { SystemUndoOutline } from '@admiral-ds/icons';
import type { ButtonAppearance } from '@admiral-ds/react-ui';
import type { FC } from 'react';
import React from 'react';
import { useSearchParams } from 'react-router-dom';
import type { IncomingMessageStatusEnum, MoneyDto } from 'src/shared/model';

import { WrButton } from '~/shared/ui/AdmiralWrappers';

enum DISABLED_KINDS {
    GET_CONTRACT_INFO = 'GET_CONTRACT_INFO',
    GET_TOKEN_INFO = 'GET_TOKEN_INFO',
    PIN_CHANGE = 'PIN_CHANGE',
    CHECK_TOKEN = 'CHECK_TOKEN',
}

interface ReversalButtonProps {
    id: string;
    operationStatus?: IncomingMessageStatusEnum;
    transactionKind?: string;
    isReversalTransaction?: boolean;
    transactionClearingAmount?: MoneyDto;
    appearance?: ButtonAppearance;
}

export const ReversalButton: FC<ReversalButtonProps> = ({
    id,
    operationStatus,
    transactionKind,
    isReversalTransaction,
    transactionClearingAmount,
    appearance,
}) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const isDisabledStatus =
        operationStatus === 'REJECTED' ||
        operationStatus === 'PROCESSING' ||
        operationStatus === 'RECEIVED' ||
        operationStatus === 'SYSTEM_ERROR';

    const isDisabledKind =
        transactionKind === DISABLED_KINDS.CHECK_TOKEN ||
        transactionKind === DISABLED_KINDS.GET_CONTRACT_INFO ||
        transactionKind === DISABLED_KINDS.GET_TOKEN_INFO ||
        transactionKind === DISABLED_KINDS.PIN_CHANGE;

    const isDisabledReversal = isReversalTransaction === true;

    const isCurrencyDisabled = transactionClearingAmount?.currency !== '643';

    const isDisabled = isDisabledStatus || isDisabledKind || isDisabledReversal || isCurrencyDisabled;

    return (
        <WrButton
            disabled={isDisabled}
            iconStart={<SystemUndoOutline />}
            appearance={appearance}
            dimension='s'
            onClick={() => {
                searchParams.set('modal', id);
                setSearchParams(searchParams);
            }}
        >
            Reversal
        </WrButton>
    );
};
