import { SystemEditOutline } from '@admiral-ds/icons';
import type { TableRow } from '@admiral-ds/react-ui';
import React from 'react';
import type { CardStatusEnum, LimitItemDto } from 'src/shared/model';

import type { WrColumnType } from '~/shared/ui/AdmiralWrappers';
import { WrButton, WrLink } from '~/shared/ui/AdmiralWrappers';
import { routeUtils } from '~/shared/utils/routesUtils';

interface LimitsTableColumnType extends WrColumnType {
    name: keyof LimitItemDto | 'action';
}

export const columnList: (
    cardId: string | undefined,
    cardStatus: CardStatusEnum | undefined,
    setQueryParams: (param: string, value: string) => void
) => LimitsTableColumnType[] = (cardId, cardStatus, setQueryParams) => [
    {
        name: 'limitId',
        title: 'ID лимита',
        width: 160,
        renderCell: (id) => <WrLink to={routeUtils.createLimitDetailsRoute(cardId, id)}>{id}</WrLink>,
    },
    {
        name: 'operationSelectionCode',
        title: 'Тип лимита ',
        width: 160,
    },
    {
        name: 'periodType',
        title: 'Период расчета',
    },
    {
        name: 'periodLen',
        title: 'Продолжительность',
        width: 160,
    },
    {
        name: 'sum',
        title: 'Сумма лимита',
        width: 160,
    },
    {
        name: 'count',
        title: 'Кол-во операций',
        width: 160,
    },
    {
        name: 'utilizationCount' as keyof LimitItemDto,
        title: 'Израсх. кол-во операций',
        renderCell: (_, row: TableRow & LimitItemDto) => row.limitUtilization?.utilizationCount,
    },
    {
        name: 'utilizationSum' as keyof LimitItemDto,
        title: 'Израсх. сумма лимита',
        renderCell: (_, row: TableRow & LimitItemDto) => row.limitUtilization?.utilizationSum,
    },
    {
        name: 'sourceInfo',
        title: 'Источник данных',
        width: 140,
        renderCell: (source) => {
            return source === 'default' ? 'Общебанковский' : 'Индивидуальный';
        },
    },
    {
        name: 'status',
        title: 'Статус',
    },
    {
        name: 'action',
        title: 'Ред-ть',
        renderCell: (_, row: TableRow & LimitItemDto) => (
            <WrButton
                appearance='ghost'
                dimension='s'
                iconStart={<SystemEditOutline />}
                onClick={() => setQueryParams('limitModal', row.limitId)}
                disabled={cardStatus !== 'ACTIVE'}
            />
        ),
    },
];
