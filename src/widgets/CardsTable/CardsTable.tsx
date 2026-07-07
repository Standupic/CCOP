import { SystemArrowsHorizontalOutline } from '@admiral-ds/icons';
import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { CARD_PRODUCT_MAPPING } from 'src/shared/constants/uiMappings';
import type { CardItemDto } from 'src/shared/model';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useCardsSearch } from '~/shared/api/useCardsSearch';
import {
    WrButton,
    type WrColumnType,
    WrHint,
    WrLink,
    WrNotificationItem,
    WrPill,
    WrSpinner,
    WrTable,
    type WrTableRowType,
} from '~/shared/ui/AdmiralWrappers';

import { CardStatusModal } from '../CardStatusModal';
import * as Styles from './CardsTable.styles';

const columnList: (setParam: (cardId: string) => void) => WrColumnType[] = (setParam) => [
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
    {
        name: 'action',
        title: 'Действия',
        width: 200,
        renderCell(_: string, row: WrTableRowType & CardItemDto) {
            const Btn = () => (
                <WrButton
                    onClick={() => setParam(row.cardId)}
                    iconStart={<SystemArrowsHorizontalOutline />}
                    appearance='ghost'
                    dimension='s'
                    disabled={row.status === 'CLOSED'}
                >
                    Сменить статус
                </WrButton>
            );
            return row.status === 'CLOSED' ? (
                <WrHint text='Cтатус карты окончательный и не подлежит смене'>
                    <Btn />
                </WrHint>
            ) : (
                <Btn />
            );
        },
    },
];

export const CardsTable = (): JSX.Element => {
    const { data, isFetching } = useCardsSearch();
    const [searchParams, setSearchParams] = useSearchParams();

    const setParam = (id: string) => {
        searchParams.set('cardStatusModal', id);
        setSearchParams(searchParams);
    };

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
            {data.itemsList.length > 0 ? (
                <Styles.ItemsNumberText font='Body/Body 1 Short' forwardedAs='p'>
                    Найдено: {data.itemsList.length} результат
                </Styles.ItemsNumberText>
            ) : (
                ''
            )}
            <WrTable columnList={columnList(setParam)} data={data.itemsList} idKey='cardId' />
            <CardStatusModal />
        </>
    );
};
