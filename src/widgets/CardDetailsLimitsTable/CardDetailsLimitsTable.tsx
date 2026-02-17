import React, { useCallback, useMemo } from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import {
    limitLevelList,
    limitPeriodList,
    limitSourcelList,
    limitStatusesList,
    limitTypeList,
} from 'src/shared/constants/enumLists';
import type { LimitItemDto } from 'src/shared/model';
import { type LimitsFilterUI, useCardDetailsLimitsStore } from 'src/shared/store/useCardDetailsLimitsStore';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import { useGetLimits } from '~/shared/api/useGetLimits';
import type { WrColumnType } from '~/shared/ui/AdmiralWrappers';
import { WrButton, WrDrawer, WrLink, WrPaginationOne, WrSelect, WrTable } from '~/shared/ui/AdmiralWrappers';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';

import * as Styles from './CardDetailsLimitsTable.styles';

interface LimitsTableColumnType extends WrColumnType {
    name: keyof LimitItemDto | 'action';
}

const columnList: (cardId?: string) => LimitsTableColumnType[] = (cardId?: string) => [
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

    const { data: cardData } = useGetCardDetails({ cardId });

    const isDisabled = useMemo(() => {
        return cardData?.gbl !== 'CIB';
    }, [cardData]);

    const [resetFilter, setSearchEnabled, setFilter, resetPagination, pagination, setPage, setPageSize] =
        useCardDetailsLimitsStore((state) => [
            state.resetFilter,
            state.setSearchEnabled,
            state.setFilter,
            state.resetPagination,
            state.pagination,
            state.setPage,
            state.setPageSize,
        ]);

    const { handleSubmit, control, reset } = useForm<LimitsFilterUI>({
        mode: 'onBlur',
    });

    const { data } = useGetLimits({ cardId });

    const onSubmit: SubmitHandler<LimitsFilterUI> = (data) => {
        setFilter(data);
        resetPagination();
        setSearchEnabled(true);
        setOpened(false);
    };

    const onReset = () => {
        resetFilter();
        reset();
    };

    const onMultiSelectChange = useCallback((field: ControllerRenderProps) => {
        return (e: React.ChangeEvent<HTMLSelectElement>) => {
            const newValues = Array.from(e.target.selectedOptions).map((option) => option.value);
            field.value = newValues;
            field.onChange(newValues);
        };
    }, []);

    const handlePaginationChange = (event: { page: number; pageSize: number }) => {
        if (pagination.pageNumber !== event.page) {
            setPage(event.page);
        } else if (pagination.pageSize !== event.pageSize) {
            setPageSize(event.pageSize);
        }
        setSearchEnabled(true);
    };

    if (!data) {
        return <ErrorScreen errorMessage='Ошибка во время получения информации о лимитах' />;
    }

    const FiltersDrawerContent = () => {
        return (
            <form onSubmit={handleSubmit(onSubmit)}>
                <Styles.FiltersContainer>
                    <Styles.FiltersFields>
                        <Controller
                            control={control}
                            name='statuses'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    style={{ width: '100%' }}
                                    title='Статус'
                                    placeholder='Выберите значение'
                                    selectOptions={limitStatusesList}
                                    {...field}
                                    multiple
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='sourcesInfo'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    style={{ width: '100%' }}
                                    title='Источник данных'
                                    placeholder='Выберите значение'
                                    selectOptions={limitSourcelList}
                                    {...field}
                                    multiple
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelectionCodes'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    style={{ width: '100%' }}
                                    title='Тип лимита'
                                    placeholder='Выберите значение'
                                    selectOptions={limitTypeList}
                                    {...field}
                                    multiple
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='periodTypes'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    style={{ width: '100%' }}
                                    title='Период расчета лимита'
                                    placeholder='Выберите значение'
                                    selectOptions={limitPeriodList}
                                    {...field}
                                    multiple
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='levels'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    style={{ width: '100%' }}
                                    title='Уровень применения лимита'
                                    placeholder='Выберите значение'
                                    selectOptions={limitLevelList}
                                    {...field}
                                    multiple
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                    </Styles.FiltersFields>
                    <Styles.FiltersButtons>
                        <WrButton dimension='s' appearance='secondary' onClick={onReset}>
                            Сбросить фильтры
                        </WrButton>
                        <Styles.CancelAndShowButtons>
                            <WrButton dimension='s' appearance='secondary' onClick={() => setOpened(false)}>
                                Отмена
                            </WrButton>
                            <WrButton dimension='s' type='submit' appearance='primary'>
                                Показать
                            </WrButton>
                        </Styles.CancelAndShowButtons>
                    </Styles.FiltersButtons>
                </Styles.FiltersContainer>
            </form>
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
                <WrButton disabled={isDisabled} dimension='s' appearance='secondary'>
                    Установить лимит
                </WrButton>
            </Styles.Buttons>

            <WrTable columnList={columnList(cardId)} data={data?.items} idKey='limitId' />
            <WrPaginationOne
                onChange={handlePaginationChange}
                page={pagination.pageNumber}
                pageSize={pagination.pageSize}
                pageSizes={[10, 20, 30]}
                totalItems={pagination.totalItems ?? data.items.length}
            />
        </Styles.Box>
    );
};
