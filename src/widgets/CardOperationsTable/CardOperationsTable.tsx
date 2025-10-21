import type { TableRow } from '@admiral-ds/react-ui';
import type { FC, ReactNode } from 'react';
import React from 'react';

import type { WrColumnType } from '~/shared/ui/AdmiralWrappers';
import { WrTable } from '~/shared/ui/AdmiralWrappers';

import type { CardOperationDto } from '../../shared/types/OperationsApi.types';

interface CardOperationsTableProps {
    operations: CardOperationDto[];
}

type DataRow = TableRow & CardOperationDto;

const columnList: WrColumnType[] = [
    {
        name: 'dpan',
        title: 'Карта',
        width: 160,
    },
    {
        name: 'arn',
        title: 'ARN',
        width: 160,
    },
    {
        name: 'rrn',
        title: 'RRN',
    },
    {
        name: 'transactionLocalDateTime',
        title: 'Дата и время операции',
        width: 160,
    },
    {
        name: 'transactionAmountValue',
        title: 'Сумма транзакции',
        width: 160,
        renderCell(_, row: DataRow): ReactNode {
            return <>{row.transactionAmount.value}</>;
        },
    },
    {
        name: 'transactionAmountCurrency',
        title: 'Валюта транзакции',
        width: 160,
        renderCell(_, row: DataRow): ReactNode {
            return <>{row.transactionAmount.currency}</>;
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
    },
    {
        name: 'action',
        title: 'Действия',
    },
];

const rowList: DataRow[] = [
    {
        id: '22ad7fa9-9a60-4f45-8df3-aa8b88527880',
        operationId: '22ad7fa9-9a60-4f45-8df3-aa8b88527880',
        dpan: '1111-1111-1111-1111-1111',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'AUTH',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmount: {
            value: '500000.00',
            currency: 'RUB',
        },
    },
    {
        id: '22ad7fa9-9a60-4145-8df3-aa8b885f7880',
        operationId: '22ad7fa9-9a60-4145-8df3-aa8b885f7880',
        dpan: '2222-2222-2222-2222-2222',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'AUTH',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmount: {
            value: '500000.00',
            currency: 'RUB',
        },
    },
    {
        id: '22ad3fa9-9a60-4f45-8df3-aa8b885f7880',
        operationId: '22ad3fa9-9a60-4f45-8df3-aa8b885f7880',
        dpan: '3333-3333-3333-3333-3333',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'AUTH',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmount: {
            value: '500000.00',
            currency: 'RUB',
        },
    },
];

export const CardOperationsTable: FC<CardOperationsTableProps> = ({ operations }) => {
    return (
        <>
            <WrTable columnList={columnList} rowList={rowList} />
        </>
    );
};
