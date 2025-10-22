import { SystemUndoOutline } from '@admiral-ds/icons';
import { TextButton } from '@admiral-ds/react-ui';
import type { FC, ReactNode } from 'react';
import React from 'react';

import type { WrColumnType, WrTableRowType } from '~/shared/ui/AdmiralWrappers';
import { WrLink, WrPill, WrTable } from '~/shared/ui/AdmiralWrappers';

import { ReadableCurrency } from '../../shared/constants/readableCurrency';
import type { IOperation } from '../../shared/types/OperationsApi.types';
import { TransactionalCurrency } from '../../shared/types/OperationsApi.types';
import * as Styles from './OperationsTable.styles';

interface CardOperationsTableProps {
    operations: IOperation[];
}

type RowData = WrTableRowType & IOperation;

const rowList: RowData[] = [
    {
        id: '22ad7fa9-9a60-4f45-8df3-aa8b88527880',
        dpan: '1111-1111-1111-1111-1111',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'AUTH',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmountValue: '500000.00',
        transactionAmountCurrency: TransactionalCurrency.RUB,
    },
    {
        id: '22ad7fa9-9a60-4145-8df3-aa8b885f7880',
        dpan: '2222-2222-2222-2222-2222',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'AUTH',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmountValue: '500000.00',
        transactionAmountCurrency: TransactionalCurrency.RUB,
    },
    {
        id: '22ad3fa9-9a60-4f45-8df3-aa8b885f7880',
        dpan: '3333-3333-3333-3333-3333',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'PRESENTMENT',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmountValue: '500000.00',
        transactionAmountCurrency: TransactionalCurrency.RUB,
    },
];

const columnList: WrColumnType[] = [
    {
        name: 'dpan',
        title: 'Карта',
        width: 104,
        renderCell(dpan: string): React.ReactNode {
            return (
                <WrLink href={`/AdministrationOfCardTransactions/${dpan}/details/`} style={{ textWrap: 'nowrap' }}>
                    {dpan}
                </WrLink>
            );
        },
    },
    {
        name: 'arn',
        title: 'ARN',
        renderCell(arn: string): React.ReactNode {
            return <WrLink href={`/AdministrationOfCardTransactions/operations/${arn}/details/`}>{arn}</WrLink>;
        },
        width: 205,
    },
    {
        name: 'rrn',
        title: 'RRN',
        width: 140,
    },
    {
        name: 'transactionLocalDateTime',
        title: 'Дата и время операции',
        width: 190,
    },
    {
        name: 'transactionAmountValue',
        title: 'Сумма транзакции',
        width: 157,
        renderCell(transactionAmountValue: string): ReactNode {
            return <>{transactionAmountValue}</>;
        },
    },
    {
        name: 'transactionAmountCurrency',
        title: 'Валюта транзакции',
        width: 161,
        renderCell(transactionAmountCurrency: TransactionalCurrency): ReactNode {
            return <>{ReadableCurrency[transactionAmountCurrency]}</>;
        },
    },
    {
        name: 'authorizationCode',
        title: 'Код авторизации',
        width: 140,
    },
    {
        name: 'transactionLifePhase',
        title: 'Фаза ЖЦ транзакции',
        renderCell(phase: string): ReactNode {
            return <WrPill backgroundColor='Cyan/Cyan 70' fontColor='Special/Static White' text={phase} />;
        },
        width: 174,
    },
    {
        name: 'action',
        title: 'Действия',
        renderCell(_, row: IOperation): ReactNode {
            return (
                <TextButton
                    disabled={row.transactionLifePhase === 'PRESENTMENT'}
                    text='Reversal'
                    iconStart={<SystemUndoOutline />}
                >
                    Reversal
                </TextButton>
            );
        },
        width: 123,
    },
];

export const OperationsTable: FC<CardOperationsTableProps> = ({ operations }) => {
    return (
        <Styles.Container>
            <Styles.ItemsCount>{rowList.length > 0 ? `Найдено ${rowList.length} результат` : ''}</Styles.ItemsCount>
            <WrTable columnList={columnList} rowList={rowList} />
        </Styles.Container>
    );
};
