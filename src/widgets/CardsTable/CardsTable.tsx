import React from 'react';
import type { CardItems, CardsSearchRes } from 'src/shared/types/CardsApi.types';
import type { AddTypeToFields } from 'src/shared/utils/typeUtils';

import { type WrColumnType, WrNotificationItem, type WrTableRowType } from '~/shared/ui/AdmiralWrappers';

import { ItemsNumberText, StyledSpinner, StyledTable } from './CardsTable.styles';

type TableCardItems = AddTypeToFields<CardItems, React.ReactNode>;

type RowData = WrTableRowType & TableCardItems;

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

const rowList = (data?: CardsSearchRes) => {
    const res: RowData[] = [];
    if (!data) {
        return [];
    }

    data.items.map((item, index) => {
        res.push({ ...item, id: index });
    });

    return res;
};

interface CardsTableProps {
    data?: CardsSearchRes;
    loading: boolean;
}

export const CardsTable = ({ data, loading }: CardsTableProps): JSX.Element => {
    if (loading) {
        return <StyledSpinner dimension='xl' />;
    }
    if (!data) {
        return (
            <WrNotificationItem style={{ width: 620 }}>
                Введите данные и нажмите кнопку "Поиск" для отображения результатов
            </WrNotificationItem>
        );
    }

    return (
        <>
            {data.items.length > 0 ? (
                <ItemsNumberText font='Body/Body 1 Short' forwardedAs='p'>
                    Найдено {data.items.length} результат
                </ItemsNumberText>
            ) : (
                ''
            )}
            <StyledTable columnList={columnList} rowList={rowList(data)} />
        </>
    );
};
