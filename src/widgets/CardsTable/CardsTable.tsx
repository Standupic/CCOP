import React from 'react';
import type { CardItems } from 'src/shared/types/CardsApi.types';
import type { AddTypeToFields } from 'src/shared/utils/typeUtils';

import type { WrColumnType, WrTableRowType } from '~/shared/ui/AdmiralWrappers';
import { WrLink } from '~/shared/ui/AdmiralWrappers';

import { ItemsNumberText, StyledTable } from './CardsTable.styles';

type TableCardItems = AddTypeToFields<CardItems, React.ReactNode>;

type RowData = WrTableRowType & TableCardItems;

const rowList: RowData[] = [
    {
        id: '0001',
        dpan: <WrLink href='/AdministrationOfCardTransactions/123456ABCDEF7890/details/'>1234 56AB CDEF 7890</WrLink>,
        status: 'ACTIVE',
        gbl: 'Виртуальная универсальная бизнес карта / СМБ',
        accountNumber: '[номер счёта]',
        productCode: 'ООО "Компания"',
        clientId: '[client id]',
    },
    {
        id: '0002',
        dpan: <WrLink href='/AdministrationOfCardTransactions/123456ABCDEF7890/details/'>1234 56AB CDEF 7890</WrLink>,
        status: 'ACTIVE',
        gbl: 'Виртуальная универсальная бизнес карта / СМБ',
        accountNumber: '[номер счёта]',
        productCode: 'ООО "Компания"',
        clientId: '[client id]',
    },
];

const columnList: WrColumnType[] = [
    {
        name: 'dpan',
        title: 'DPAN',
        width: 180,
    },
    {
        name: 'status',
        title: 'Статус',
    },
    {
        name: 'gbl',
        title: 'Наименование ЮЛ',
        width: 370,
    },
    {
        name: 'accountNumber',
        title: 'Номер счета',
        width: 160,
    },
    {
        name: 'productCode',
        title: 'Наименование продукта',
        width: 240,
    },
    {
        name: 'clientId',
        title: 'Идентификатор клиента',
    },
];

export const CardsTable = (): JSX.Element => {
    return (
        <>
            {rowList.length > 0 ? (
                <ItemsNumberText font='Body/Body 1 Short' forwardedAs='p'>
                    Найдено {rowList.length} результат
                </ItemsNumberText>
            ) : (
                ''
            )}
            <StyledTable columnList={columnList} rowList={rowList} />
        </>
    );
};
