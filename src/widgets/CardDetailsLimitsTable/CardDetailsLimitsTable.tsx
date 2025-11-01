import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import type { LimitFilterDto, LimitItemDto } from 'src/shared/types/LimitsApi.types';
import { routeUtils } from 'src/shared/utils/routesUtils';
import type { AddTypeToFields } from 'src/shared/utils/typeUtils';

import { useGetLimits } from '~/shared/api/useGetLimits';
import type { WrColumnType, WrTableRowType } from '~/shared/ui/AdmiralWrappers';
import { WrButton, WrDrawer, WrLink, WrSelect, WrTable } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardDetailsLimitsTable.styles';

interface LimitsTableColumnType extends WrColumnType {
    name: keyof LimitItemDto | 'action';
}

type TableLimitItems = AddTypeToFields<LimitItemDto, React.ReactNode> & WrTableRowType;

const columnList: LimitsTableColumnType[] = [
    {
        name: 'limitId',
        title: 'ID лимита',
        width: 160,
        renderCell: (id) => <WrLink href={routeUtils.createLimitDetailsUrl(id)}>{id}</WrLink>,
    },
    {
        name: 'limitUtilization',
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
        title: 'Израсходованная сумма',
        width: 160,
    },
    {
        name: 'sourceInfo',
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
    const [opened, setOpened] = React.useState(false);

    const { cardId } = useParams();

    const [limitFilter, setLimitFilter] = useState<LimitFilterDto>({
        cardId: cardId ?? '',
        clientId: '',
        groupCode: '',
        holderId: '',
        productInstanceId: '',
        representativeId: '',
    });

    const { data } = useGetLimits({ filter: limitFilter });

    const FiltersDrawerContent = () => {
        return (
            <Styles.FiltersContainer>
                <Styles.FiltersFields>
                    <WrSelect
                        dimension='s'
                        style={{ width: '100%' }}
                        title='Статус'
                        placeholder='Выберите значение'
                        selectOptions={['1', '2']}
                        value={limitFilter.clientId}
                        onChange={(e) => setLimitFilter((prev) => ({ ...prev, clientId: e.target.value }))}
                    />
                    <WrSelect
                        dimension='s'
                        style={{ width: '100%' }}
                        title='Источник данных'
                        placeholder='Выберите значение'
                        selectOptions={[]}
                    />
                    <WrSelect
                        dimension='s'
                        style={{ width: '100%' }}
                        title='Тип лимита'
                        placeholder='Выберите значение'
                        selectOptions={[]}
                    />
                    <WrSelect
                        dimension='s'
                        style={{ width: '100%' }}
                        title='Период расчета лимита'
                        placeholder='Выберите значение'
                        selectOptions={[]}
                    />
                    <WrSelect
                        dimension='s'
                        style={{ width: '100%' }}
                        title='Уровень применения лимита'
                        placeholder='Выберите значение'
                        selectOptions={[]}
                    />
                </Styles.FiltersFields>
                <Styles.FiltersButtons>
                    <WrButton dimension='s' appearance='secondary' onClick={() => null}>
                        Сбросить фильтры
                    </WrButton>
                    <Styles.CancelAndShowButtons>
                        <WrButton dimension='s' appearance='secondary' onClick={() => null}>
                            Отмена
                        </WrButton>
                        <WrButton dimension='s' appearance='primary' onClick={() => null}>
                            Показать
                        </WrButton>
                    </Styles.CancelAndShowButtons>
                </Styles.FiltersButtons>
            </Styles.FiltersContainer>
        );
    };

    return (
        <Styles.Box>
            <WrDrawer title='Фильтры' isOpen={opened} onClose={() => setOpened(false)}>
                <FiltersDrawerContent />
            </WrDrawer>
            <Styles.Buttons>
                <WrButton dimension='s' appearance='secondary' onClick={() => setOpened(true)}>
                    Фильтры
                </WrButton>
                <WrButton dimension='s' appearance='secondary'>
                    Установить лимит
                </WrButton>
            </Styles.Buttons>
            <Styles.Table>
                {data?.items ? <WrTable columnList={columnList} rowList={data?.items as TableLimitItems[]} /> : ''}
            </Styles.Table>
        </Styles.Box>
    );
};
