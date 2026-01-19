import { SystemUndoOutline } from '@admiral-ds/icons';
import { TextButton } from '@admiral-ds/react-ui';
import type { FC } from 'react';
import React from 'react';
import { useSearchParams } from 'react-router-dom';
import type { IncomingMessageStatusEnum } from 'src/shared/model';

enum DISABLED_KINDS {
    GET_CONTRACT_INFO = 'GetContractInfo',
    GET_TOKEN_INFO = 'GetTokenInfo',
    PIN_CHANGE = 'PINChange',
    CHECK_TOKEN = 'CheckToken',
}

interface ReversalButtonProps {
    id: string;
    operationStatus?: IncomingMessageStatusEnum;
    isReversalTransaction?: boolean;
    transactionKind?: string;
}

export const ReversalButton: FC<ReversalButtonProps> = ({
    id,
    operationStatus,
    isReversalTransaction,
    transactionKind,
}) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const isDisabledStatus =
        !operationStatus ||
        operationStatus === 'REJECTED' ||
        operationStatus === 'PROCESSING' ||
        operationStatus === 'RECEIVED' ||
        operationStatus === 'SYSTEM_ERROR';

    const isDisabledKind =
        !transactionKind ||
        transactionKind === DISABLED_KINDS.CHECK_TOKEN ||
        transactionKind === DISABLED_KINDS.GET_CONTRACT_INFO ||
        transactionKind === DISABLED_KINDS.GET_TOKEN_INFO ||
        transactionKind === DISABLED_KINDS.PIN_CHANGE;

    const isDisabledReversal = isReversalTransaction === undefined || isReversalTransaction === true;

    const isDisabled = isDisabledStatus || isDisabledKind || isDisabledReversal;

    return (
        <TextButton
            disabled={isDisabled}
            text='Reversal'
            iconStart={<SystemUndoOutline />}
            onClick={() => {
                searchParams.set('modal', id);
                setSearchParams(searchParams);
            }}
        >
            Reversal
        </TextButton>
    );
};
