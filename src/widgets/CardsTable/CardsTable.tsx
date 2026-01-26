import React from 'react';
import { CARD_PRODUCT_MAPPING } from 'src/shared/constants/uiMappings';
import type { CardItemDto } from 'src/shared/model';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useCardsSearch } from '~/shared/api/useCardsSearch';
import {
    type WrColumnType,
    WrLink,
    WrNotificationItem,
    WrPill,
    WrSpinner,
    WrTable,
    type WrTableRowType,
} from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardsTable.styles';

const columnList: WrColumnType[] = [
    {
        name: 'dpan',
        title: 'DPAN',
        width: 180,
        renderCell(dpan: string, row: WrTableRowType & CardItemDto) {
            return <WrLink to={routeUtils.createCardDetailsRoute(row.cardId)}>{dpan}</WrLink>;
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
        renderCell(productCode: string) {
            return CARD_PRODUCT_MAPPING[productCode] ?? '-';
        },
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
            <WrTable columnList={columnList} data={data.items} idKey='cardId' />
        </>
    );
};
