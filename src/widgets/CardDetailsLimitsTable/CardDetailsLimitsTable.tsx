import React from 'react';
import type { AddTypeToFields } from 'src/shared/utils/typeUtils';

import type { WrColumnType, WrTableRowType } from '~/shared/ui/AdmiralWrappers';
import { WrButton, WrLink, WrTable } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardDetailsLimitsTable.styles';

interface OperationTableItem {
    limitId: string;
    limitType: string;
    calcPeriod: string;
    duration: string;
    limitSum: string;
    amountSpent: string;
    dataSource: string;
    status: string;
    action: string;
}

type TableCardItems = AddTypeToFields<OperationTableItem, React.ReactNode>;

type RowData = WrTableRowType & TableCardItems;

const rowList: RowData[] = [
    {
        id: '0001',
        limitId: <WrLink href='/AdministrationOfCardTransactions/limits/123456789123/'>123456789123...</WrLink>,
        limitType: 'Снятие средств с карты',
        calcPeriod: 'Месяц',
        duration: '12',
        limitSum: '10 000 000 руб.',
        amountSpent: '5 000 000 руб.',
        dataSource: 'Общебанковский',
        status: 'Активный',
        action: '...',
    },
    {
        id: '0002',
        limitId: <WrLink href='/AdministrationOfCardTransactions/limits/123456789123/'>123456789123...</WrLink>,
        limitType: 'Снятие средств с карты',
        calcPeriod: 'Месяц',
        duration: '12',
        limitSum: '10 000 000 руб.',
        amountSpent: '5 000 000 руб.',
        dataSource: 'Общебанковский',
        status: 'Активный',
        action: '...',
    },
];

const columnList: WrColumnType[] = [
    {
        name: 'limitId',
        title: 'ID лимита',
        width: 160,
    },
    {
        name: 'limitType',
        title: 'Тип лимита ',
        width: 160,
    },
    {
        name: 'calcPeriod',
        title: 'Период расчета',
    },
    {
        name: 'duration',
        title: 'Продолжительность',
        width: 160,
    },
    {
        name: 'limitSum',
        title: 'Сумма лимита',
        width: 160,
    },
    {
        name: 'amountSpent',
        title: 'Израсходованная сумма',
        width: 160,
    },
    {
        name: 'dataSource',
        title: 'Источник данных',
        width: 140,
    },
    {
        name: 'status',
        title: 'Статус',
    },
    {
        name: 'action',
        title: 'Ред-ть',
    },
];

export const CardDetailsLimitsTable: React.FC = () => {
    return (
        <Styles.Box>
            <Styles.Buttons>
                <WrButton dimension='m' appearance='secondary'>
                    Фильтры
                </WrButton>
                <WrButton dimension='m' appearance='secondary'>
                    Установить лимит
                </WrButton>
            </Styles.Buttons>
            <Styles.Table>
                <WrTable columnList={columnList} rowList={rowList} />
            </Styles.Table>
        </Styles.Box>
    );
};
