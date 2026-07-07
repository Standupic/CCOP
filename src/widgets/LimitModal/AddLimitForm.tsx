/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useMemo } from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import {
    authenticationModeList,
    cardEntryModeList,
    limitLevelList,
    limitPeriodList,
    limitReverseTypeList,
    limitTypeCodeList,
    limitTypeList,
    operationSelectionCodeList,
    terminalTypeList,
} from 'src/shared/constants/enumLists';
import type { LimitOperationSelectionDto, LimitPeriodTypeEnum, LimitReverseTypeEnum } from 'src/shared/model';
import { LimitLevelEnum, LimitStatusEnum } from 'src/shared/model';
import { type AddLimitFormDto, useAddLimitStore } from 'src/shared/store/useAddLimitStore';
import styled from 'styled-components';

import useAddLimit from '~/shared/api/useAddLimit';
import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import { useGetDictMcc, useGetDictOksm, useGetDictOkv } from '~/shared/api/useGetDictionaries';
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

const FieldsRowGrid1c = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 24px;
`;

type AddLimitFormUi = StringifyDeep<AddLimitFormDto>;

const emptyFormValue: Partial<AddLimitFormUi> = {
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
    reverseType: '' as LimitReverseTypeEnum,
    sum: '',
    level: '' as LimitLevelEnum,
    periodType: '' as LimitPeriodTypeEnum,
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

function convertUiFormToDto(data: AddLimitFormUi): AddLimitFormDto {
    const res: AddLimitFormDto = {
        ...data,
        sum: data.sum !== '' && data.sum !== undefined ? Number(data.sum) : undefined,
        periodLen: data.periodLen !== '' && data.periodLen !== undefined ? Number(data.periodLen) : undefined,
        count: data.count !== '' && data.count !== undefined ? Number(data.count) : undefined,
        limitPriorityInType:
            data.limitPriorityInType !== '' && data.limitPriorityInType !== undefined
                ? Number(data.limitPriorityInType)
                : undefined,
        status: LimitStatusEnum.ACTIVE,
    };
    delete res.level;
    return res;
}

interface AddLimitFormProps {
    onClose: () => void;
}

export const AddLimitForm = ({ onClose }: AddLimitFormProps): JSX.Element => {
    const { data: dataMcc, isLoading: isLoadingMcc, isError: isErrorMcc } = useGetDictMcc();
    const { data: dataOkv, isLoading: isLoadingOkv, isError: isErrorOkv } = useGetDictOkv();
    const { data: dataOksm, isLoading: isLoadingOksm, isError: isErrorOksm } = useGetDictOksm();

    const { cardId } = useParams();
    const { control, handleSubmit, getValues, setValue, watch, reset, clearErrors, getFieldState } =
        useForm<AddLimitFormUi>({
            mode: 'onBlur',
        });
    const { data: cardData } = useGetCardDetails({ cardId });

    const [setFilter] = useAddLimitStore((state) => [state.setFilter]);
    const { mutate, isPending } = useAddLimit(onClose);

    const onSubmit: SubmitHandler<AddLimitFormUi> = (data) => {
        const level = getValues('level');
        switch (level) {
            case LimitLevelEnum.CARD:
                data.cardId = cardData?.cardId;
                break;
            case LimitLevelEnum.CLIENT:
                data.clientId = cardData?.client?.clientId;
                break;
            case LimitLevelEnum.GROUP:
                data.groupCode = cardData?.groupCode;
                break;
            case LimitLevelEnum.HOLDER:
                data.holderId = cardData?.holder?.holderId;
                break;
            case LimitLevelEnum.PRODUCT_INSTANCE:
                data.productInstanceId = cardData?.productInstance?.productInstanceId;
                break;
            case LimitLevelEnum.REPRESENTATIVE:
                data.representativeId = cardData?.representativeId;
                break;
        }

        setFilter(convertUiFormToDto(data));
        mutate();
    };

    const onReset = () => {
        reset({ ...emptyFormValue });
    };

    const onMultiSelectChange = (field: ControllerRenderProps) => {
        return (e: React.ChangeEvent<HTMLSelectElement>) => {
            const newValues = Array.from(e.target.selectedOptions).map((option) => option.value);
            field.onChange(newValues);
        };
    };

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

    const watchWrapper = useCallback(
        (fieldName: keyof AddLimitFormDto) => {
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
        const res = limitTypeCode.length === 0;
        if (res && watchWrapper('limitPriorityInType')) {
            setValue('limitPriorityInType', '');
        }
        return res;
    }, [watchWrapper('limitTypeCode'), setValue]);

    const isReversTypeDisabled = useMemo(() => {
        const periodType = watchWrapper('periodType') as LimitPeriodTypeEnum;
        const res =
            periodType === 'SINGLE' ||
            periodType === 'SLIDING_DAYS' ||
            periodType === 'SLIDING_HOURS' ||
            periodType === 'SLIDING_MINUTES';

        if (res && watchWrapper('reverseType')) {
            setValue('reverseType', '' as LimitReverseTypeEnum);
        }
        return res;
    }, [watchWrapper('periodType')]);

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
                            name='level'
                            rules={{ required: { value: true, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    dimension='s'
                                    label='Уровень применения лимита'
                                    placeholder='Выберите значение'
                                    selectOptions={limitLevelList}
                                    required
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
                            name='sum'
                            rules={{
                                required: { value: isSumRequired, message: 'Обязательное поле' },
                            }}
                            render={({ field, fieldState }) => (
                                <WrNumberInputField
                                    dimension='s'
                                    label='Сумма лимита'
                                    title='Сумма лимита'
                                    placeholder='Введите сумму лимита'
                                    required={isSumRequired}
                                    {...field}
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
                            rules={{
                                required: { value: isCountRequired, message: 'Обязательное поле' },
                                pattern: {
                                    value: /^\d+$/,
                                    message: 'Поле должно содержать только цифры',
                                },
                            }}
                            render={({ field, fieldState }) => (
                                <WrInputField
                                    dimension='s'
                                    label='Количество операций'
                                    title='Количество операций'
                                    placeholder='Введите кол-во операций'
                                    required={isCountRequired}
                                    {...field}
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
                                    displayClearIcon
                                    disabled={isPeriodLenDisabled}
                                    required={!isPeriodLenDisabled}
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
                            name='operationSelection.cardEntryMode'
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Способ предъявления карты'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={cardEntryModeList}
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
                            name='operationSelection.currency'
                            rules={{ required: { value: isOtherParamsrequired, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Валюта транзакции'
                                    placeholder='Выберите значения'
                                    dimension='s'
                                    selectOptions={okvList}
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
                                    selectOptions={limitTypeCodeList}
                                    {...field}
                                    displayClearIcon
                                />
                            )}
                        />
                        <Controller
                            control={control}
                            name='limitPriorityInType'
                            render={({ field, fieldState }) => (
                                <WrNumberInputField
                                    label='Приоритетность лимита в рамках кода типа лимита'
                                    placeholder='Введите значение'
                                    dimension='s'
                                    {...field}
                                    precision={0}
                                    displayClearIcon
                                    disabled={isPriorityDisabled}
                                    status={fieldState.error ? 'error' : undefined}
                                    extraText={fieldState.error ? fieldState.error.message : undefined}
                                    thousand=''
                                    displayPlusMinusIcons={false}
                                    defaultValue=''
                                    minValue={0}
                                />
                            )}
                        />
                    </FieldsRowGrid3c>
                    <FieldsRowGrid1c>
                        <Controller
                            control={control}
                            name='reverseType'
                            rules={{ required: { value: !isReversTypeDisabled, message: 'Обязательное поле' } }}
                            render={({ field, fieldState }) => (
                                <WrSelect
                                    label='Действия со счетчиками лимитов при возвратной операции'
                                    placeholder='Выберите значение'
                                    dimension='s'
                                    selectOptions={limitReverseTypeList}
                                    {...field}
                                    displayClearIcon
                                    disabled={isReversTypeDisabled}
                                    required={!isReversTypeDisabled}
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
                                    required
                                    {...field}
                                    maxLength={40}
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
