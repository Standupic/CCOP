/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useMemo } from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import {
    authenticationModeList,
    cardEntryModeList,
    limitPeriodList,
    limitReverseTypeList,
    limitStatusesList,
    limitTypeCodeList,
    limitTypeList,
    operationSelectionCodeList,
    terminalTypeList,
    yesNoList,
} from 'src/shared/constants/enumLists';
import type { LimitOperationSelectionDto, LimitPeriodTypeEnum, LimitReverseTypeEnum } from 'src/shared/model';
import { type EditLimitFormDto, useEditLimitStore } from 'src/shared/store/useEditLimitStore';
import styled from 'styled-components';

import useEditLimit from '~/shared/api/useEditLimit';
import { useGetDictMcc, useGetDictOksm, useGetDictOkv } from '~/shared/api/useGetDictionaries';
import { useGetLimitDetails } from '~/shared/api/useGetLimitDetails';
import {
    WrButton,
    WrInputField,
    WrModalButtonPanel,
    WrModalContent,
    WrNumberInputField,
    WrSelect,
    WrT,
} from '~/shared/ui/AdmiralWrappers';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';
import type { StringifyDeep } from '~/shared/utils/typeUtils';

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

type EditLimitFormUi = StringifyDeep<EditLimitFormDto>;

interface EditLimitFormProps {
    onClose: () => void;
}

const emptyFormValue: Partial<EditLimitFormUi> = {
    cardId: '',
    clientId: '',
    comment: '',
    count: '',
    currency: '',
    groupCode: '',
    holderId: '',
    limitPriorityInType: '',
    limitTypeCode: '',
    operationSelectionCode: '',
    periodLen: '',
    productInstanceId: '',
    representativeId: '',
    resetCounterResetTime: '',
    resetUtilization: '',
    reverseType: '' as LimitReverseTypeEnum,
    sum: '',
    operationSelection: {
        acquirer: [],
        area: [],
        authenticationMode: [],
        cardEntryMode: [],
        currency: [],
        mcc: [],
        operationKind: [],
        terminalType: [],
    },
};

function convertUiFormToDto(data: EditLimitFormUi): EditLimitFormDto {
    return {
        ...data,
        sum: data.sum !== '' && data.sum !== undefined ? Number(data.sum) : undefined,
        periodLen: data.periodLen !== '' && data.periodLen !== undefined ? Number(data.periodLen) : undefined,
        count: data.count !== '' && data.count !== undefined ? Number(data.count) : undefined,
        limitPriorityInType:
            data.limitPriorityInType !== '' && data.limitPriorityInType !== undefined
                ? Number(data.limitPriorityInType)
                : undefined,
        resetUtilization:
            data.resetUtilization !== undefined && data.resetUtilization !== ''
                ? data.resetUtilization === 'ДА'
                : undefined,
        resetCounterResetTime:
            data.resetCounterResetTime !== undefined && data.resetCounterResetTime !== ''
                ? data.resetCounterResetTime === 'ДА'
                : undefined,
    };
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

    const { control, handleSubmit, reset, watch, clearErrors, setValue, getFieldState } = useForm<EditLimitFormUi>({
        mode: 'onBlur',
    });

    const [setFilter] = useEditLimitStore((state) => [state.setFilter]);
    const { mutate, isPending } = useEditLimit(onClose, limitData);

    const onSubmit: SubmitHandler<EditLimitFormUi> = (data) => {
        setFilter({ ...convertUiFormToDto(data), limitId });
        mutate();
    };

    const onReset = () => {
        reset({ ...emptyFormValue, ...(limitData as EditLimitFormUi) });
    };

    const onMultiSelectChange = (field: ControllerRenderProps) => {
        return (e: React.ChangeEvent<HTMLSelectElement>) => {
            const newValues = Array.from(e.target.selectedOptions).map((option) => option.value);
            field.onChange(newValues);
        };
    };

    const watchWrapper = useCallback(
        (fieldName: keyof EditLimitFormDto) => {
            const val = watch(fieldName);
            return (val as string | LimitOperationSelectionDto | undefined) ?? '';
        },
        [watch]
    );

    const isSumRequired = useMemo(() => {
        const count = watchWrapper('count') as string;
        return count.length === 0;
    }, [watchWrapper('count')]);

    const isCountRequired = useMemo(() => {
        const sum = watchWrapper('sum') as string;
        return sum.length === 0;
    }, [watchWrapper('sum')]);

    const isPeriodLenDisabled = useMemo(() => {
        const periodType = watchWrapper('periodType');
        const res = periodType === 'SINGLE' || periodType === 'FOREVER';
        if (res && watchWrapper('periodLen')) {
            setValue('periodLen', '');
        }
        return res;
    }, [watchWrapper('periodType'), setValue]);

    const isResetFlagsDisabled = useMemo(() => {
        const periodType = watchWrapper('periodType') as LimitPeriodTypeEnum;
        const res =
            periodType === 'SINGLE' ||
            periodType === 'SLIDING_DAYS' ||
            periodType === 'SLIDING_HOURS' ||
            periodType === 'SLIDING_MINUTES';
        if (res && watchWrapper('resetUtilization')) {
            setValue('resetUtilization', '');
        }
        if (res && watchWrapper('resetCounterResetTime')) {
            setValue('resetCounterResetTime', '');
        }
        if (res && watchWrapper('reverseType')) {
            setValue('reverseType', '' as LimitReverseTypeEnum);
        }
        return res;
    }, [watchWrapper('periodType')]);

    const isResetUtilizationDisabled = useMemo(() => {
        const periodType = watchWrapper('periodType') as LimitPeriodTypeEnum;
        const isDisabled = periodType === 'FOREVER';
        if (isDisabled && watchWrapper('resetUtilization')) {
            setValue('resetUtilization', '');
        }
        return isDisabled;
    }, [watchWrapper('periodType')]);

    const operationSelection = useMemo(
        () => watchWrapper('operationSelection') as LimitOperationSelectionDto,
        [watchWrapper('operationSelection')]
    );

    const isOtherParamsOneFieldFilled = useMemo(() => {
        return Object.values(operationSelection).some((array) => {
            if (!array) return false;
            return array.length > 0;
        });
    }, [
        operationSelection.operationKind,
        operationSelection.terminalType,
        operationSelection.area,
        operationSelection.authenticationMode,
        operationSelection.cardEntryMode,
        operationSelection.currency,
        operationSelection.mcc,
    ]);

    const isOtherParamsrequired = useMemo(() => {
        const limitType = watchWrapper('operationSelectionCode') as string;
        if (isOtherParamsOneFieldFilled) return false;
        return limitType.length === 0;
    }, [watchWrapper('operationSelectionCode'), isOtherParamsOneFieldFilled]);

    const isPriorityDisabled = useMemo(() => {
        const limitTypeCode = watchWrapper('limitTypeCode') as string;
        return limitTypeCode.length === 0;
    }, [watchWrapper('limitTypeCode')]);

    // Сбрасываем ошибки, когда динамическое required становится false
    useEffect(() => {
        if (!isSumRequired) {
            clearErrors('sum');
        }
    }, [isSumRequired, clearErrors]);

    useEffect(() => {
        if (!isCountRequired) {
            clearErrors('count');
        }
    }, [isCountRequired, clearErrors]);

    useEffect(() => {
        if (!isOtherParamsrequired) {
            clearErrors('operationSelection.operationKind');
            clearErrors('operationSelection.terminalType');
            clearErrors('operationSelection.cardEntryMode');
            clearErrors('operationSelection.authenticationMode');
            clearErrors('operationSelection.mcc');
            clearErrors('operationSelection.area');
            clearErrors('operationSelection.currency');
        }
    }, [isOtherParamsrequired, clearErrors]);

    useEffect(() => {
        if (isOtherParamsOneFieldFilled && getFieldState('operationSelectionCode').invalid) {
            clearErrors('operationSelectionCode');
        }
    }, [isOtherParamsOneFieldFilled, clearErrors, getFieldState]);

    useEffect(() => {
        if (!isPriorityDisabled) {
            clearErrors('limitPriorityInType');
        }
    }, [isPriorityDisabled, clearErrors]);

    useEffect(() => {
        if (isPeriodLenDisabled) {
            clearErrors('periodLen');
        }
    }, [isPeriodLenDisabled, clearErrors]);

    useEffect(() => {
        if (isResetFlagsDisabled) {
            clearErrors('resetCounterResetTime');
            clearErrors('resetUtilization');
            clearErrors('reverseType');
        }
    }, [isResetFlagsDisabled, clearErrors]);

    useEffect(() => {
        if (isResetUtilizationDisabled) {
            clearErrors('resetUtilization');
        }
    }, [isResetUtilizationDisabled, clearErrors]);

    // Установка начальных значений
    useEffect(() => {
        if (limitData) {
            reset({
                ...emptyFormValue,
                ...limitData,
                operationSelection: {
                    ...emptyFormValue.operationSelection,
                    ...limitData.operationSelection,
                },
            } as EditLimitFormUi);
        }
    }, [limitData, reset]);

    const mccList = useMemo(() => {
        if (!dataMcc) return [];
        return dataMcc.map((mcc) => mcc.value.toString());
    }, [dataMcc]);

    const okvList = useMemo(() => {
        if (!dataOkv) return [];
        return dataOkv.map((okv) => okv.value.toString());
    }, [dataOkv]);

    const oksmList = useMemo(() => {
        if (!dataOksm) return [];
        return dataOksm.map((oksm) => oksm.value.toString());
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
                            rules={{ required: { value: isSumRequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrNumberInputField
                                    dimension='s'
                                    label='Сумма лимита'
                                    title='Сумма лимита'
                                    placeholder='Введите сумму лимита'
                                    required={isSumRequired}
                                    {...field}
                                    displayClearIcon
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                    thousand=''
                                    decimal='.'
                                    displayPlusMinusIcons={false}
                                    defaultValue=''
                                    minValue={0}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name='count'
                            rules={{ required: { value: isCountRequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Количество операций'
                                    title='Количество операций'
                                    placeholder='Введите кол-во операций'
                                    required={isCountRequired}
                                    {...field}
                                    displayClearIcon
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name='currency'
                            rules={{ required: { value: !isCountRequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Валюта лимита'
                                    placeholder='Выберите валюту'
                                    selectOptions={okvList}
                                    required={!isCountRequired}
                                    {...field}
                                    displayClearIcon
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
                                    displayClearIcon
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='periodLen'
                            rules={{ required: { value: !isPeriodLenDisabled, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrNumberInputField
                                    dimension='s'
                                    label='Продолжительность периода'
                                    title='Продолжительность периода'
                                    placeholder='Введите продолжительность'
                                    {...field}
                                    disabled={isPeriodLenDisabled}
                                    required={!isPeriodLenDisabled}
                                    displayClearIcon
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                    precision={0}
                                    thousand=''
                                    displayPlusMinusIcons={false}
                                    defaultValue=''
                                    minValue={0}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='operationSelectionCode'
                            rules={{ required: { value: !isOtherParamsOneFieldFilled, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Тип лимита'
                                    placeholder='Выберите тип'
                                    selectOptions={limitTypeList}
                                    required={!isOtherParamsOneFieldFilled}
                                    {...field}
                                    displayClearIcon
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
                                    displayClearIcon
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
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Тип операции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={operationSelectionCodeList}
                                    required={isOtherParamsrequired}
                                    {...field}
                                    multiple
                                    displayClearIcon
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
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Тип терминала'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={terminalTypeList}
                                    {...field}
                                    multiple
                                    displayClearIcon
                                    required={isOtherParamsrequired}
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
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Способ предъявления карты'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={cardEntryModeList}
                                    {...field}
                                    multiple
                                    displayClearIcon
                                    required={isOtherParamsrequired}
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
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Способ аутентификации'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={authenticationModeList}
                                    {...field}
                                    multiple
                                    displayClearIcon
                                    required={isOtherParamsrequired}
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
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Разрешенный код MCC'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={mccList}
                                    {...field}
                                    multiple
                                    displayClearIcon
                                    required={isOtherParamsrequired}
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
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Регион, в котором выполняется авторизация операции'
                                    placeholder='Выберите регион'
                                    dimension='s'
                                    selectOptions={oksmList}
                                    {...field}
                                    multiple
                                    displayClearIcon
                                    required={isOtherParamsrequired}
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
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Валюта транзакции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={okvList}
                                    {...field}
                                    multiple
                                    displayClearIcon
                                    required={isOtherParamsrequired}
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
                                    selectOptions={limitTypeCodeList}
                                    {...field}
                                    displayClearIcon
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='limitPriorityInType'
                            render={({ field }) => (
                                <WrNumberInputField
                                    label='Приоритетность лимита в рамках кода типа лимита'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    {...field}
                                    displayClearIcon
                                    disabled={isPriorityDisabled}
                                    thousand=''
                                    precision={0}
                                    displayPlusMinusIcons={false}
                                    defaultValue=''
                                    minValue={0}
                                />
                            )}
                        />
                    </FieldsRowGrid2cRev>
                    <FieldsRowGrid2cRev>
                        <Controller
                            control={control}
                            name='resetCounterResetTime'
                            rules={{ required: { value: !isResetFlagsDisabled, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Необходимость сброса счетчиков'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={yesNoList}
                                    {...field}
                                    displayClearIcon
                                    disabled={isResetFlagsDisabled}
                                    required={!isResetFlagsDisabled}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='resetUtilization'
                            rules={{
                                required: {
                                    value: !isResetFlagsDisabled && !isResetUtilizationDisabled,
                                    message: 'Обязательное поле',
                                },
                            }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Признак необходимости сброса текущего периода лимита'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={yesNoList}
                                    {...field}
                                    disabled={isResetFlagsDisabled || isResetUtilizationDisabled}
                                    displayClearIcon
                                    required={!isResetFlagsDisabled && !isResetUtilizationDisabled}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid2cRev>
                    <FieldsRowGrid1c>
                        <Controller
                            control={control}
                            name='reverseType'
                            rules={{ required: { value: !isResetFlagsDisabled, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Действия со счетчиками лимитов при возвратной операции'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={limitReverseTypeList}
                                    {...field}
                                    displayClearIcon
                                    disabled={isResetFlagsDisabled}
                                    required={!isResetFlagsDisabled}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid1c>
                    <FieldsRowGrid1c>
                        <Controller
                            control={control}
                            name='comment'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Основание'
                                    placeholder='Введите основание'
                                    title='Основание'
                                    {...field}
                                    required
                                    maxLength={40}
                                    displayClearIcon
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                />
                            )}
                        />
                    </FieldsRowGrid1c>
                </FieldsContainer>
            </WrModalContent>
            <WrModalButtonPanel>
                <WrButton dimension='s' type='submit' loading={isPending}>
                    Установить Лимит
                </WrButton>
                <WrButton appearance='secondary' dimension='s' onClick={onReset} disabled={isPending}>
                    Сброс
                </WrButton>
            </WrModalButtonPanel>
        </form>
    );
};
