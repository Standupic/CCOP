import React, { useEffect, useMemo } from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import {
    authenticationModeList,
    cardEntryModeList,
    limitPeriodList,
    limitReverseTypeList,
    limitStatusesList,
    limitTypeList,
    operationSelectionCodeList,
    terminalTypeList,
} from 'src/shared/constants/enumLists';
import { type EditLimitFormDto, useEditLimitStore } from 'src/shared/store/useEditLimitStore';
import styled from 'styled-components';

import useAddLimit from '~/shared/api/useAddLimit';
import { useGetDictMcc, useGetDictOksm, useGetDictOkv } from '~/shared/api/useGetDictionaries';
import { useGetLimitDetails } from '~/shared/api/useGetLimitDetails';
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

    const [searchParams] = useSearchParams();
    const limitId = searchParams.get('limitModal') as string;

    const {
        data: limitData,
        isLoading: isLoadingLimitData,
        isError: isErrorLimitData,
    } = useGetLimitDetails({ limitId });

    const { control, handleSubmit, reset } = useForm<EditLimitFormDto>({
        mode: 'onBlur',
        defaultValues: limitData,
    });

    const [setFilter] = useEditLimitStore((state) => [state.setFilter]);
    const { mutate } = useAddLimit(onClose);

    const onSubmit: SubmitHandler<EditLimitFormDto> = (data) => {
        setFilter({ ...data, limitId });
        mutate();
    };

    const onMultiSelectChange = (field: ControllerRenderProps) => {
        return (e: React.ChangeEvent<HTMLSelectElement>) => {
            const newValues = Array.from(e.target.selectedOptions).map((option) => option.value);
            field.onChange(newValues);
        };
    };

    useEffect(() => {
        reset(limitData);
    }, [limitData, reset]);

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

    if (isLoadingMcc || isLoadingOkv || isLoadingOksm || isLoadingLimitData) {
        return <LoadingScreen />;
    }

    if (isErrorMcc || isErrorOkv || isErrorOksm || isErrorLimitData) {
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
                            render={({ field, fieldState }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Продолжительность периода'
                                    title='Продолжительность периода'
                                    placeholder='Введите продолжительность'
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
                                    selectOptions={limitStatusesList}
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
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Тип операции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={operationSelectionCodeList}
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
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Тип терминала'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={terminalTypeList}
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
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Способ предъявления карты'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={cardEntryModeList}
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
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Способ аутентификации'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={authenticationModeList}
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
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Разрешенный код MCC'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={mccList}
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
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Регион, в котором выполняется авторизация операции'
                                    placeholder='Выберите регион'
                                    dimension='s'
                                    selectOptions={oksmList}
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
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Валюта транзакции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={okvList}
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
