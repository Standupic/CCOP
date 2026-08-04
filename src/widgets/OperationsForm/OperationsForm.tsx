import { useQueryClient } from '@tanstack/react-query';
import React, { useCallback, useEffect, useMemo } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import type { OperationsFilterUI } from 'src/shared/store/useOperationsSearchStore';
import { useOperationsSearchStore } from 'src/shared/store/useOperationsSearchStore';

import { QUERY_KEYS } from '~/shared/api/config';
import { useGetOperations } from '~/shared/api/useGetOperations';
import { WrButton, WrDateField, WrInputField } from '~/shared/ui/AdmiralWrappers';
import { dateRangeFieldValidators, luhnCheck } from '~/shared/utils/validationUtils';

import * as Styles from './OperationsForm.styles';

export const OperationsForm = (): JSX.Element => {
    const [
        operationsFilterStore,
        operationsFilterStoreReset,
        setSearchEnabled,
        setFilterStore,
        resetPagination,
        setFilterField,
        searchEnabled,
    ] = useOperationsSearchStore((state) => [
        state.filter,
        state.resetFilter,
        state.setSearchEnabled,
        state.setFilter,
        state.resetPagination,
        state.setFilterField,
        state.searchEnabled,
    ]);

    const queryClient = useQueryClient();

    const { handleSubmit, control, reset, watch, getValues, setValue } = useForm<OperationsFilterUI>({
        mode: 'onBlur',
        // reValidateMode: 'onChange',
    });

    const { data, isFetching } = useGetOperations();

    const onReset = () => {
        operationsFilterStoreReset();
        reset({ accountNumber: '', arn: '', authorizationCode: '', period: '', dpan: '', rrn: '' });
        queryClient.removeQueries([QUERY_KEYS.OPERATIONS]);
    };

    const watchWrapper = useCallback(
        (fieldName: keyof OperationsFilterUI) => {
            const val = watch(fieldName);
            return val ?? '';
        },
        [watch]
    );

    const onSubmit: SubmitHandler<OperationsFilterUI> = (data) => {
        setFilterStore(data);
        resetPagination();
        setSearchEnabled(true);
    };

    const bottomFieldsNotFilled = useMemo(() => {
        return (
            watchWrapper('rrn').length === 0 &&
            watchWrapper('arn').length === 0 &&
            watchWrapper('authorizationCode').length === 0
        );
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [watchWrapper('rrn'), watchWrapper('arn'), watchWrapper('authorizationCode')]);

    const isCardNumRequired = useMemo(() => {
        return watchWrapper('accountNumber').length === 0 && bottomFieldsNotFilled;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [watchWrapper('accountNumber'), bottomFieldsNotFilled]);

    const isAccNumRequired = useMemo(() => {
        return watchWrapper('dpan').length === 0 && bottomFieldsNotFilled;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [watchWrapper('dpan'), bottomFieldsNotFilled]);

    /**
     * Эффект необходим для скрытия не шифрованного номера карты
     * путем установки значения поля номер карты на основе данных из пропса 'data'.
     * Если значение поля не является числом и пропс 'data' содержит элементы,
     * то устанавливает значение равным dpan первого элемента массива items.
     *
     * @param {Object} data - Объект с данными, содержащий массив items.
     * @param {Function} getValues - Функция для получения значений полей формы.
     * @param {Function} setValue - Функция для установки значения поля формы.
     */
    useEffect(() => {
        const pan = getValues('dpan') ?? '';
        if (pan.length > 0 && /^\d+$/.test(pan) && data && data.itemsList.length > 0) {
            if (data.itemsList[0].dpan) {
                setFilterField('dpan', data.itemsList[0].dpan);
            }
            setValue('dpan', data.itemsList[0].dpan);
        }
    }, [data, getValues, setFilterField, setValue, searchEnabled]);

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Styles.Container>
                <Styles.Row>
                    <Controller
                        name='dpan'
                        control={control}
                        defaultValue={operationsFilterStore.dpan}
                        disabled={isFetching || watchWrapper('accountNumber').length > 0}
                        rules={{
                            minLength: { value: 16, message: 'Номер карты - 16 символов' },
                            maxLength: { value: 16, message: 'Номер карты - 16 символов' },
                            required: {
                                value: isCardNumRequired,
                                message: 'Поле является обязательным',
                            },
                            pattern: { value: /^[a-zA-Z0-9]{16}$/, message: 'Использованы некорректные символы' },
                            validate: {
                                luhnAlgo: (val) => {
                                    if (!val) {
                                        return true;
                                    }
                                    if (/^\d+$/.test(val)) {
                                        return luhnCheck(val) || 'Некорректный номер карты';
                                    }
                                    return true;
                                },
                            },
                        }}
                        render={({ field, fieldState }) => (
                            <WrInputField
                                label='Номер карты'
                                style={{ width: 320 }}
                                dimension='s'
                                required={isCardNumRequired}
                                {...field}
                                status={
                                    fieldState.isTouched && fieldState.error && !field.disabled ? 'error' : undefined
                                }
                                extraText={
                                    fieldState.isTouched && fieldState.error && !field.disabled
                                        ? fieldState.error.message
                                        : undefined
                                }
                                maxLength={16}
                            />
                        )}
                    />
                    <Controller
                        name='accountNumber'
                        control={control}
                        disabled={isFetching || watchWrapper('dpan').length > 0}
                        defaultValue={operationsFilterStore.accountNumber}
                        rules={{
                            minLength: { value: 20, message: 'Номер счета - 20 символов' },
                            maxLength: { value: 20, message: 'Номер счета - 20 символов' },
                            required: {
                                value: isAccNumRequired,
                                message: 'Поле является обязательным',
                            },
                            pattern: {
                                value: /^\d+$/,
                                message: 'Поле должно содержать только цифры',
                            },
                        }}
                        render={({ field, fieldState }) => (
                            <WrInputField
                                label='Номер счета'
                                style={{ width: 320 }}
                                dimension='s'
                                required={isAccNumRequired}
                                {...field}
                                status={
                                    fieldState.isTouched && fieldState.error && !field.disabled ? 'error' : undefined
                                }
                                extraText={
                                    fieldState.isTouched && fieldState.error && !field.disabled
                                        ? fieldState.error.message
                                        : undefined
                                }
                                maxLength={20}
                            />
                        )}
                    />
                    <Controller
                        name='period'
                        control={control}
                        disabled={isFetching}
                        defaultValue={operationsFilterStore.period}
                        rules={{
                            required: {
                                value: bottomFieldsNotFilled,
                                message: 'Поле является обязательным',
                            },
                            validate: {
                                dateComplete: dateRangeFieldValidators.underscoreValidator,
                                dateRange: dateRangeFieldValidators.rangeValidator,
                            },
                        }}
                        render={({ field, fieldState }) => (
                            <WrDateField
                                label='Период'
                                type='date-range'
                                style={{ width: 320 }}
                                dimension='s'
                                {...field}
                                onChange={(e) => {
                                    if (e.target.value === '__.__.____ - __.__.____') {
                                        e.target.value = '';
                                    }
                                    field.onChange(e);
                                }}
                                required={bottomFieldsNotFilled}
                                status={fieldState.error ? 'error' : undefined}
                                extraText={fieldState.error ? fieldState.error.message : undefined}
                                displayClearIcon
                            />
                        )}
                    />
                </Styles.Row>
                <Styles.Row>
                    <Controller
                        name='rrn'
                        control={control}
                        disabled={isFetching}
                        defaultValue={operationsFilterStore.rrn}
                        rules={{
                            minLength: { value: 12, message: 'RRN - 12 символов' },
                            maxLength: { value: 12, message: 'RRN - 12 символов' },
                            pattern: {
                                value: /^\d+$/,
                                message: 'Поле должно содержать только цифры',
                            },
                        }}
                        render={({ field, fieldState }) => (
                            <WrInputField
                                label='RRN'
                                style={{ width: 320 }}
                                dimension='s'
                                {...field}
                                status={fieldState.isTouched && fieldState.error ? 'error' : undefined}
                                extraText={
                                    fieldState.isTouched && fieldState.error ? fieldState.error.message : undefined
                                }
                                maxLength={12}
                            />
                        )}
                    />
                    <Controller
                        name='arn'
                        control={control}
                        disabled={isFetching}
                        defaultValue={operationsFilterStore.arn}
                        rules={{
                            minLength: { value: 23, message: 'ARN - 23 символов' },
                            maxLength: { value: 23, message: 'ARN - 23 символов' },
                            pattern: {
                                value: /^\d+$/,
                                message: 'Поле должно содержать только цифры',
                            },
                        }}
                        render={({ field, fieldState }) => (
                            <WrInputField
                                label='ARN'
                                style={{ width: 320 }}
                                dimension='s'
                                {...field}
                                status={fieldState.isTouched && fieldState.error ? 'error' : undefined}
                                extraText={
                                    fieldState.isTouched && fieldState.error ? fieldState.error.message : undefined
                                }
                                maxLength={23}
                            />
                        )}
                    />
                    <Controller
                        name='authorizationCode'
                        control={control}
                        disabled={isFetching}
                        defaultValue={operationsFilterStore.authorizationCode}
                        rules={{
                            minLength: { value: 6, message: 'Код авторизации - 6 символов' },
                            maxLength: { value: 6, message: 'Код авторизации - 6 символов' },
                        }}
                        render={({ field, fieldState }) => (
                            <WrInputField
                                label='Код авторизации'
                                style={{ width: 320 }}
                                dimension='s'
                                {...field}
                                status={fieldState.isTouched && fieldState.error ? 'error' : undefined}
                                extraText={
                                    fieldState.isTouched && fieldState.error ? fieldState.error.message : undefined
                                }
                                maxLength={6}
                            />
                        )}
                    />
                </Styles.Row>
                <Styles.Row>
                    <WrButton dimension='m' type='submit' disabled={isFetching}>
                        Найти
                    </WrButton>
                    <WrButton onClick={onReset} appearance='secondary' dimension='m' type='reset' disabled={isFetching}>
                        Сбросить
                    </WrButton>
                </Styles.Row>
            </Styles.Container>
        </form>
    );
};
