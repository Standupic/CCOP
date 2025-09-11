import React from 'react';
import type { AddTypeToFields } from 'src/shared/utils/typeUtils';

import type { WrColumnType, WrTableRowType } from '~/shared/ui/AdmiralWrappers';
import { WrLink, WrTable } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './OperationsTable.styles';

interface OperationTableItem {
    dpan: string;
    arn: string;
    rrn: string;
    operationDateTime: string;
    transactionSum: string;
    transactionCur: string;
    authCode: string;
    phase: string;
    action: string;
}

type TableCardItems = AddTypeToFields<OperationTableItem, React.ReactNode>;

type RowData = WrTableRowType & TableCardItems;

const rowList: RowData[] = [
    {
        id: '0001',
        dpan: <WrLink href='/AdministrationOfCardTransactions/123456ABCDEF7890/details/'>1234 56AB CDEF 7890</WrLink>,
        arn: <WrLink href='/AdministrationOfCardTransactions/operations/1/details/'>12345678912345678912345</WrLink>,
        rrn: '124455',
        operationDateTime: '12.12.2025 12:30:40',
        transactionSum: '1 000 000',
        transactionCur: 'Российский рубль',
        authCode: '12345',
        phase: 'Auth',
        action: 'Reversal',
    },
    {
        id: '0002',
        dpan: <WrLink href='/AdministrationOfCardTransactions/123456ABCDEF7890/details/'>1234 56AB CDEF 7890</WrLink>,
        arn: <WrLink href='/AdministrationOfCardTransactions/operations/2/details/'>12345678912345678912345</WrLink>,
        rrn: '124455',
        operationDateTime: '12.12.2025 12:30:40',
        transactionSum: '1 000 000',
        transactionCur: 'Российский рубль',
        authCode: '12345',
        phase: 'Auth',
        action: 'Reversal',
    },
];

const columnList: WrColumnType[] = [
    {
        name: 'dpan',
        title: 'DPAN',
        width: 200,
    },
    {
        name: 'arn',
        title: 'ARN',
    },
    {
        name: 'rrn',
        title: 'RRN',
    },
    {
        name: 'operationDateTime',
        title: 'Дата и время операции',
        width: 160,
    },
    {
        name: 'transactionSum',
        title: 'Сумма транзакции',
    },
    {
        name: 'transactionCur',
        title: 'Валюта транзакции',
        width: 160,
    },
    {
        name: 'authCode',
        title: 'Код авторизации',
    },
    {
        name: 'phase',
        title: 'Фаза ЖЦ транзакции',
    },
    {
        name: 'action',
        title: 'Действия',
    },
];

export const OperationsTable = (): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.ItemsCount>{rowList.length > 0 ? `Найдено ${rowList.length} результат` : ''}</Styles.ItemsCount>
            <WrTable columnList={columnList} rowList={rowList} />
        </Styles.Container>
    );
};
