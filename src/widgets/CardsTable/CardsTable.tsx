import React from 'react';
import type { CardItemDto, CardSearchResultDto } from 'src/shared/types/CardsApi.types';
import { routeUtils } from 'src/shared/utils/routesUtils';
import type { AddTypeToFields } from 'src/shared/utils/typeUtils';

import { useCardsSearch } from '~/shared/api/useCardsSearch';
import {
    type WrColumnType,
    WrLink,
    WrNotificationItem,
    WrPill,
    WrSpinner,
    type WrTableRowType,
} from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardsTable.styles';

type TableCardItems = AddTypeToFields<CardItemDto, React.ReactNode>;

type RowData = WrTableRowType & TableCardItems;

const columnList: WrColumnType[] = [
    {
        name: 'dpan',
        title: 'DPAN',
        width: 180,
        renderCell(dpan: string, row: WrTableRowType & CardItemDto) {
            return <WrLink href={routeUtils.createCardDetailsUrl(row.cardId)}>{dpan}</WrLink>;
        },
    },
    {
        name: 'status',
        title: 'Статус',
        renderCell(status: string) {
            return <WrPill backgroundColor='Cyan/Cyan 70' fontColor='Special/Static White' text={status} />;
        },
    },
    {
        name: 'client',
        title: 'Наименование ЮЛ',
        width: 300,
        renderCell(_client: string, row: WrTableRowType & CardItemDto) {
            return row.client ? row.client.fullName : '-';
        },
    },
    {
        name: 'accountNumber',
        title: 'Номер счета',
        width: 160,
    },
    {
        name: 'productCode',
        title: 'Наименование продукта',
        width: 300,
    },
    {
        name: 'clientId',
        title: 'Идентификатор клиента',
        width: 200,
        renderCell(_client: string, row: WrTableRowType & CardItemDto) {
            return row.client && row.client.clientId ? row.client.clientId : '-';
        },
    },
];

const rowList = (data?: CardSearchResultDto) => {
    const res: RowData[] = [];
    if (!data) {
        return [];
    }

    data.items.map((item, index) => {
        res.push({
            ...item,
            id: index,
        });
    });

    return res;
};

export const CardsTable = (): JSX.Element => {
    const { data, isFetching } = useCardsSearch();
    if (isFetching) {
        return (
            <Styles.Loader>
                <WrSpinner dimension='xl' />
            </Styles.Loader>
        );
    }
    if (!data) {
        return (
            <WrNotificationItem style={{ width: '45%' }}>
                Введите данные и нажмите кнопку "Поиск" для отображения результатов
            </WrNotificationItem>
        );
    }

    return (
        <>
            {data.items.length > 0 ? (
                <Styles.ItemsNumberText font='Body/Body 1 Short' forwardedAs='p'>
                    Найдено: {data.items.length} результат
                </Styles.ItemsNumberText>
            ) : (
                ''
            )}
            <Styles.StyledTable columnList={columnList} rowList={rowList(data)} />
        </>
    );
};
