import React from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import {
    authenticationModeList,
    cardEntryModeList,
    limitLevelList,
    limitPeriodList,
    limitReverseTypeList,
    limitTypeList,
    operationSelectionCodeList,
    terminalTypeList,
} from 'src/shared/constants/enumLists';
import type { AddLimitFormDto } from 'src/shared/store/useAddLimitStore';
import styled from 'styled-components';

import { WrButton, WrInputField, WrModalButtonPanel, WrModalContent, WrSelect, WrT } from '~/shared/ui/AdmiralWrappers';

const FieldsContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

const FieldsRowGrid3c = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
`;

const FieldsRowGrid2c = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
`;

const FieldsRowGrid1c = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 24px;
`;

export const AddLimitForm = (): JSX.Element => {
    const { control, handleSubmit } = useForm<AddLimitFormDto>({
        mode: 'onBlur',
    });

    const onSubmit: SubmitHandler<AddLimitFormDto> = (data) => {
        console.log(data);
    };

    const onMultiSelectChange = (field: ControllerRenderProps) => {
        return (e: React.ChangeEvent<HTMLSelectElement>) => {
            const newValues = Array.from(e.target.selectedOptions).map((option) => option.value);
            field.onChange(newValues);
        };
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <WrModalContent>
                <FieldsContainer>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='level'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Уровень применения лимита'
                                    placeholder='Выберите значение'
                                    selectOptions={limitLevelList}
                                    {...field}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='sum'
                            render={({ field }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Сумма лимита'
                                    title='Сумма лимита'
                                    placeholder='Введите сумму лиимта'
                                    {...field}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name='count'
                            render={({ field }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Количество операций'
                                    title='Количество операций'
                                    placeholder='Введите кол-во операций'
                                    {...field}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name='currency'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Валюта лимита'
                                    placeholder='Выберите валюту'
                                    selectOptions={[]}
                                    {...field}
                                    disabled
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='periodType'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Период расчета лимита'
                                    placeholder='Выберите период'
                                    selectOptions={limitPeriodList}
                                    {...field}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='periodLen'
                            render={({ field }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Продолжительность периода'
                                    title='Продолжительность периода'
                                    placeholder='Введите продолжительность'
                                    {...field}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelectionCode'
                            render={({ field }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Тип лимита'
                                    placeholder='Выберите тип'
                                    selectOptions={limitTypeList}
                                    {...field}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid1c>
                        <WrT font='Header/H6'>Иные параметры и ограничения</WrT>
                    </FieldsRowGrid1c>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='operationSelection.operationKind'
                            render={({ field }) => (
                                <WrSelect
                                    label='Тип операции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={operationSelectionCodeList}
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelection.terminalType'
                            render={({ field }) => (
                                <WrSelect
                                    label='Тип терминала'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={terminalTypeList}
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelection.cardEntryMode'
                            render={({ field }) => (
                                <WrSelect
                                    label='Способ предъявления карты'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={cardEntryModeList}
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='operationSelection.authenticationMode'
                            render={({ field }) => (
                                <WrSelect
                                    label='Способ аутентификации'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={authenticationModeList}
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid1c>
                        <Controller
                            control={control}
                            name='operationSelection.mcc'
                            render={({ field }) => (
                                <WrSelect
                                    label='Разрешенный код MCC'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={[]}
                                    {...field}
                                    disabled
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                    </FieldsRowGrid1c>
                    <FieldsRowGrid2c>
                        <Controller
                            control={control}
                            name='operationSelection.area'
                            render={({ field }) => (
                                <WrSelect
                                    label='Регион, в котором выполняется авторизация операции'
                                    placeholder='Выберите регион'
                                    dimension='s'
                                    selectOptions={[]}
                                    {...field}
                                    disabled
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelection.currency'
                            render={({ field }) => (
                                <WrSelect
                                    label='Валюта транзакции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={[]}
                                    {...field}
                                    disabled
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                />
                            )}
                        />
                    </FieldsRowGrid2c>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='limitTypeCode'
                            render={({ field }) => (
                                <WrSelect
                                    label='Код типа лимита для приоритезации'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={limitTypeList}
                                    {...field}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='limitPriorityInType'
                            render={({ field }) => (
                                //@ts-expect-error unknown-type-error
                                <WrSelect
                                    label='Приоритетность лимита в рамках кода типа лимита'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={[]}
                                    {...field}
                                    disabled
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid1c>
                        <Controller
                            control={control}
                            name='reverseType'
                            render={({ field }) => (
                                <WrSelect
                                    label='Действия со счетчиками лимитов при возвратной операции'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={limitReverseTypeList}
                                    {...field}
                                />
                            )}
                        />
                    </FieldsRowGrid1c>
                    <FieldsRowGrid1c>
                        <Controller
                            control={control}
                            name='comment'
                            render={({ field }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Основание'
                                    placeholder='Введите основание'
                                    title='Основание'
                                    {...field}
                                />
                            )}
                        />
                    </FieldsRowGrid1c>
                </FieldsContainer>
            </WrModalContent>
            <WrModalButtonPanel>
                <WrButton type='submit'>Установить Лимит</WrButton>
            </WrModalButtonPanel>
        </form>
    );
};
