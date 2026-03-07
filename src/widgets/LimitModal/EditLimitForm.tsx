import { useQueryClient } from '@tanstack/react-query';
import React, { useMemo } from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import {
    authenticationModeList,
    cardEntryModeList,
    limitPeriodList,
    limitReverseTypeList,
    limitTypeList,
    operationSelectionCodeList,
    terminalTypeList,
} from 'src/shared/constants/enumLists';
import { type EditLimitFormDto, useEditLimitStore } from 'src/shared/store/useEditLimitStore';
import styled from 'styled-components';

import { QUERY_KEYS } from '~/shared/api/config';
import useAddLimit from '~/shared/api/useAddLimit';
import { useGetDictMcc, useGetDictOksm, useGetDictOkv } from '~/shared/api/useGetDictionaries';
import { WrButton, WrInputField, WrModalButtonPanel, WrModalContent, WrSelect, WrT } from '~/shared/ui/AdmiralWrappers';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';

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

const FieldsRowGrid2cRev = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 24px;
`;

const FieldsRowGrid1c = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 24px;
`;

interface EditLimitFormProps {
    onClose: () => void;
}

export const EditLimitForm = ({ onClose }: EditLimitFormProps): JSX.Element => {
    const { data: dataMcc, isLoading: isLoadingMcc, isError: isErrorMcc } = useGetDictMcc();
    const { data: dataOkv, isLoading: isLoadingOkv, isError: isErrorOkv } = useGetDictOkv();
    const { data: dataOksm, isLoading: isLoadingOksm, isError: isErrorOksm } = useGetDictOksm();

    const { control, handleSubmit } = useForm<EditLimitFormDto>({
        mode: 'onBlur',
    });

    const [setFilter] = useEditLimitStore((state) => [state.setFilter]);
    const { mutate } = useAddLimit();
    const queryClient = useQueryClient();

    const onSubmit: SubmitHandler<EditLimitFormDto> = (data) => {
        setFilter(data);
        mutate();
        onClose();
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LIMITS] });
    };

    const onMultiSelectChange = (field: ControllerRenderProps) => {
        return (e: React.ChangeEvent<HTMLSelectElement>) => {
            const newValues = Array.from(e.target.selectedOptions).map((option) => option.value);
            field.onChange(newValues);
        };
    };

    const mccList = useMemo(() => {
        if (!dataMcc) return [];
        return dataMcc.map((mcc) => mcc.value);
    }, [dataMcc]);

    const okvList = useMemo(() => {
        if (!dataOkv) return [];
        return dataOkv.map((okv) => okv.value);
    }, [dataOkv]);

    const oksmList = useMemo(() => {
        if (!dataOksm) return [];
        return dataOksm.map((oksm) => oksm.value);
    }, [dataOksm]);

    if (isLoadingMcc || isLoadingOkv || isLoadingOksm) {
        return <LoadingScreen />;
    }

    if (isErrorMcc || isErrorOkv || isErrorOksm) {
        return <ErrorScreen errorMessage='Не удалось получить справочную информацию.' />;
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <WrModalContent>
                <FieldsContainer>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='sum'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Сумма лимита'
                                    title='Сумма лимита'
                                    placeholder='Введите сумму лиимта'
                                    required
                                    {...field}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name='count'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Количество операций'
                                    title='Количество операций'
                                    placeholder='Введите кол-во операций'
                                    required
                                    {...field}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name='currency'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Валюта лимита'
                                    placeholder='Выберите валюту'
                                    selectOptions={okvList}
                                    required
                                    {...field}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='periodType'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Период расчета лимита'
                                    placeholder='Выберите период'
                                    selectOptions={limitPeriodList}
                                    required
                                    {...field}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='periodLen'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Продолжительность периода'
                                    title='Продолжительность периода'
                                    placeholder='Введите продолжительность'
                                    required
                                    {...field}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelectionCode'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Тип лимита'
                                    placeholder='Выберите тип'
                                    selectOptions={limitTypeList}
                                    required
                                    {...field}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='status'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Статус'
                                    placeholder='Выберите статус'
                                    selectOptions={[]}
                                    required
                                    {...field}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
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
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Тип операции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={operationSelectionCodeList}
                                    required
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelection.terminalType'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Тип терминала'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={terminalTypeList}
                                    required
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelection.cardEntryMode'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Способ предъявления карты'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={cardEntryModeList}
                                    required
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid3c>
                        <Controller
                            control={control}
                            name='operationSelection.authenticationMode'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Способ аутентификации'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={authenticationModeList}
                                    required
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid1c>
                        <Controller
                            control={control}
                            name='operationSelection.mcc'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Разрешенный код MCC'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={mccList}
                                    required
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid1c>
                    <FieldsRowGrid2c>
                        <Controller
                            control={control}
                            name='operationSelection.area'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Регион, в котором выполняется авторизация операции'
                                    placeholder='Выберите регион'
                                    dimension='s'
                                    selectOptions={oksmList}
                                    required
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelection.currency'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Валюта транзакции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={okvList}
                                    required
                                    {...field}
                                    multiple
                                    //@ts-expect-error unknown-type-error
                                    onChange={onMultiSelectChange(field)}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid2c>
                    <FieldsRowGrid2cRev>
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
                    </FieldsRowGrid2cRev>
                    <FieldsRowGrid2cRev>
                        <Controller
                            control={control}
                            name='limitTypeCode'
                            render={({ field }) => (
                                <WrSelect
                                    label='Необходимость сброса счетчиков'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={[]}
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
                                    label='Признак необходимости сброса текущего периода лимита'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={[]}
                                    {...field}
                                    disabled
                                />
                            )}
                        />
                    </FieldsRowGrid2cRev>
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
                                    required
                                    {...field}
                                />
                            )}
                        />
                    </FieldsRowGrid1c>
                </FieldsContainer>
            </WrModalContent>
            <WrModalButtonPanel>
                <WrButton dimension='s' type='submit'>
                    Установить Лимит
                </WrButton>
            </WrModalButtonPanel>
        </form>
    );
};
