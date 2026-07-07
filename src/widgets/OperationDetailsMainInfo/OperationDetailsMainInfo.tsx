import { CategoryKeysOutline, DocumentsAccountDetailOutline, SystemUndoOutline } from '@admiral-ds/icons';
import React from 'react';
import { useParams } from 'react-router-dom';
import { useOperationDetailsStore } from 'src/shared/store/useOperationDetailsStore';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';

import * as Styles from './OperationDetailsMainInfo.styles';

export const OperationDetailsMainInfo = (): JSX.Element => {
    const { operationId } = useParams();
    const { data } = useGetOperationById(operationId);
    const [isInfoMasked] = useOperationDetailsStore((state) => [state.isInfoMasked]);
    return (
        <Styles.OperationDetailsMainInfoContainer>
            <Styles.Row>
                <DetailsField
                    icon={data?.result?.resultMessage === 'Approved' ? 'check' : undefined}
                    label='Результат обработки'
                    value={data?.result?.resultMessage}
                />
                <DetailsField label='Карта' value={data?.dpan} />
                <DetailsField label='ARN' value={data?.arn} isMasked={isInfoMasked} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Причина отказа' value={data?.result?.declineReason} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Назначение платежа' value={data?.purpose?.description} isMasked={isInfoMasked} />
            </Styles.Row>
            <Styles.Header>
                <CategoryKeysOutline width={36} />
                <WrT font='Header/H6'>Авторизация</WrT>
            </Styles.Header>
            <Styles.Row>
                <DetailsField label='Код авторизации' value={data?.result?.authorizationCode} isMasked={isInfoMasked} />
                <DetailsField label='RRN' value={data?.rrn} isMasked={isInfoMasked} />
                <DetailsField label='Внутренний идентификатор операции' value={data?.operationId} />
            </Styles.Row>
            <Styles.Header>
                <DocumentsAccountDetailOutline width={36} />
                <WrT font='Header/H6'>Клиринг/сеттлмент</WrT>
            </Styles.Header>
            <Styles.Row>
                <DetailsField label='Номер файла клиринга' value={undefined} />
                <DetailsField
                    label='Сумма в валюте сеттлемента'
                    value={data?.transactionClearingAmount?.value}
                    isMasked={isInfoMasked}
                />
                <DetailsField
                    label='Валюта сеттлемента'
                    value={data?.transactionClearingAmount?.currency}
                    isMasked={isInfoMasked}
                />
            </Styles.Row>
            <Styles.Header>
                <SystemUndoOutline width={36} />
                <WrT font='Header/H6'>Reversal</WrT>
            </Styles.Header>
            <Styles.Row>
                <DetailsField label='Причина реверса' value={data?.reversalReason} />
                <DetailsField label='Основание ручной отмены' value={data?.reversalReasonDescription} />
            </Styles.Row>
            <WrT font='Header/H6'>Проводка</WrT>
            <Styles.Row>
                <DetailsField
                    label='Номер счета (ДТ)'
                    value={data?.source?.accountNumber}
                    isMasked={isInfoMasked}
                    maskType='ACCOUNT'
                />
                <DetailsField
                    label='Номер счета (КТ)'
                    value={data?.target?.accountNumber}
                    isMasked={isInfoMasked}
                    maskType='ACCOUNT'
                />
            </Styles.Row>
            <WrT font='Header/H6'>Иные детали</WrT>
            <Styles.Row>
                <DetailsField label='Статус операции' value={data?.operationStatus} />
                <DetailsField label='Статус фин. инструкции' value={data?.financialInstructionStatus} />
                <DetailsField label='Статус отката транзакции' value={data?.transactionUndoState} />
            </Styles.Row>
        </Styles.OperationDetailsMainInfoContainer>
    );
};
