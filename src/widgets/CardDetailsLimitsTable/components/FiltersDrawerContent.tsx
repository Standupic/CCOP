import React from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import {
    limitLevelList,
    limitPeriodList,
    limitSourcelList,
    limitStatusesList,
    limitTypeList,
} from 'src/shared/constants/enumLists';
import { type LimitsFilterUI, useCardDetailsLimitsStore } from 'src/shared/store/useCardDetailsLimitsStore';

import { WrButton, WrSelect } from '~/shared/ui/AdmiralWrappers';

import * as Styles from '../CardDetailsLimitsTable.styles';

interface FiltersDrawerContentProps {
    setOpened: (value: boolean) => void;
}

export const FiltersDrawerContent: React.FC<FiltersDrawerContentProps> = ({ setOpened }) => {
    const [filter, setFilter, resetFilter, resetPagination, setSearchEnabled] = useCardDetailsLimitsStore((state) => [
        state.filter,
        state.setFilter,
        state.resetFilter,
        state.resetPagination,
        state.setSearchEnabled,
    ]);
    const { handleSubmit, control, reset } = useForm<LimitsFilterUI>({
        mode: 'onBlur',
        defaultValues: filter,
    });

    const onSubmit: SubmitHandler<LimitsFilterUI> = (data) => {
        setFilter(data);
        resetPagination();
        setSearchEnabled(true);
        setOpened(false);
    };

    const onReset = () => {
        resetFilter();
        reset({ levels: [], operationSelectionCodes: [], periodTypes: [], sourcesInfo: [], statuses: [] });
        setSearchEnabled(true);
    };
    const onMultiSelectChange = (field: ControllerRenderProps) => {
        return (e: React.ChangeEvent<HTMLSelectElement>) => {
            const newValues = Array.from(e.target.selectedOptions).map((option) => option.value);
            field.onChange(newValues);
        };
    };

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
                                label='Статус'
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
                                label='Источник данных'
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
                                label='Тип лимита'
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
                                label='Период расчета лимита'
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
                                label='Уровень применения лимита'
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
