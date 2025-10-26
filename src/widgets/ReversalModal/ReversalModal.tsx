import type { FC } from 'react';
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { WrModal, WrModalTitle } from '~/shared/ui/AdmiralWrappers';
import { ReversalForm, ReversalGreetings } from '~/widgets/ReversalModal';

import { ROUTES } from '../../shared/constants/routes';
import type { OperationDetailsDto } from '../../shared/types/OperationsApi.types';

const operationDetails: OperationDetailsDto = {
    operationId: '22ad7fa9-9a60-4f45-8df3-aa8b885f7880',
    dpan: 'string',
    maskedPan: '0619168478316945',
    transactionLifePhase: 'AUTH',
    transactionUndoState: 'NORMAL',
    transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
    operationStatus: 'APPROVED',
    financialInstructionStatus: 'COMPLETED',
    rrn: '513413504695',
    terminal: {
        merchantName: 'string',
        acquirerCountry: '643',
        name: '00005606',
        type: 'Pos',
        mcc: 5691,
    },
    customerChecks: {
        isCustomerPresent: true,
        isSignChecked: true,
        isTdsChecked: true,
    },
    cardEntryMode: 'Icc',
    tokenKind: 'CARD',
    arn: '79999995217716170000069',
    paymentSystem: 'MIR',
    transactionAmount: {
        value: '500000.00',
        currency: 'RUB',
    },
    transactionClearingAmount: {
        value: '500000.00',
        currency: 'RUB',
    },
    transactionKind: 'Cash',
    isAdviceTransaction: true,
    isReversalTransaction: true,
    reversalReason: 'Timeout',
    result: {
        resultMessage: 'Approved',
        authorizationCode: 'D4HJ91',
        declineReason: 'Клиринг невозможен: Операция не может быть обработана',
    },
    reversalReasonDescription: 'string',
    cardId: 'string',
    purpose: {
        description: 'Оплата ЖКХ',
    },
    source: {
        accountNumber: 'string',
    },
    target: {
        accountNumber: 'string',
    },
};

export const ReversalModal: FC = () => {
    const [isConfirm, setIsConfirm] = useState(false);

    const [searchParams] = useSearchParams();
    const operationId = searchParams.get('modal');

    const { data, isFetching } = useGetOperationById(operationId);

    const navigate = useNavigate();

    const onClose = () => navigate(ROUTES.OPERATIONS);

    if (!operationId) {
        return null;
    }

    return operationId ? (
        <WrModal onClose={onClose} aria-labelledby='modal-title' closeOnOutsideClick closeOnEscapeKeyDown>
            <WrModalTitle id='modal-title'>Внимание</WrModalTitle>

            {isConfirm ? (
                <ReversalForm operation={operationDetails} isFetching={isFetching} />
            ) : (
                <ReversalGreetings onClose={onClose} onNextStep={() => setIsConfirm(true)} />
            )}
        </WrModal>
    ) : null;
};
