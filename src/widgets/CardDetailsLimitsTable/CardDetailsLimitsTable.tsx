import React from 'react';
import { useParams } from 'react-router-dom';
import { routeUtils } from 'src/shared/utils/routesUtils';
import type { AddTypeToFields } from 'src/shared/utils/typeUtils';

import type { WrColumnType, WrTableRowType } from '~/shared/ui/AdmiralWrappers';
import { WrButton, WrDrawer, WrLink, WrSelect, WrTable } from '~/shared/ui/AdmiralWrappers';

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
        limitId: <WrLink href={routeUtils.createLimitDetailsUrl('123456789123')}>123456789123...</WrLink>,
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
        limitId: <WrLink href={routeUtils.createLimitDetailsUrl('123456789123')}>123456789123...</WrLink>,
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

const FiltersDrawerContent = () => {
    return (
        <Styles.FiltersContainer>
            <Styles.FiltersFields>
                <WrSelect
                    dimension='s'
                    style={{ width: '100%' }}
                    title='Статус'
                    placeholder='Выберите значение'
                    selectOptions={['123123', '123121rerere']}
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

export const CardDetailsLimitsTable: React.FC = () => {
    const [opened, setOpened] = React.useState(false);

    const { cardId } = useParams();

    console.log(cardId);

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
                <WrTable columnList={columnList} rowList={rowList} />
            </Styles.Table>
        </Styles.Box>
    );
};
