import type { InputFieldProps } from '@admiral-ds/react-ui';
import { useQueryClient } from '@tanstack/react-query';
import React, { useEffect, useMemo } from 'react';
import type { SubmitHandler, UseControllerProps } from 'react-hook-form';
import { useController, useForm } from 'react-hook-form';
import { defaultCardsFilter, useCardSearchStore } from 'src/shared/store/useCardSearchStore';
import { luhnCheck } from 'src/shared/utils/validationUtils';

import { QUERY_KEYS } from '~/shared/api/config';
import { useCardsSearch } from '~/shared/api/useCardsSearch';
import { WrButton, WrInputField } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardsForm.styles';

interface CardSearchInputs {
    dpan: string;
    tin: string;
    accountNumber: string;
}

const CardInputField = (props: InputFieldProps & UseControllerProps<CardSearchInputs>) => {
    const { field, fieldState } = useController(props);

    return (
        <WrInputField
            width='320px'
            {...field}
            {...props}
            status={fieldState.isTouched && fieldState.error ? 'error' : undefined}
            extraText={fieldState.isTouched && fieldState.error ? fieldState.error.message : undefined}
        />
    );
};

export function CardsForm(): JSX.Element {
    const queryClient = useQueryClient();

    const [setFilter, setSearchEnabled, resetPagination, resetFilter] = useCardSearchStore((state) => [
        state.setFilter,
        state.setSearchEnabled,
        state.resetPagination,
        state.resetFilter,
    ]);

    const { handleSubmit, control, setValue, getValues, reset, watch, formState } = useForm<CardSearchInputs>({
        defaultValues: defaultCardsFilter,
        mode: 'onChange',
    });

    const { data, isFetching } = useCardsSearch();

    const pan = watch('dpan') ?? '';
    const tin = watch('tin') ?? '';
    const accountNumber = watch('accountNumber') ?? '';

    const hasAnyField = useMemo(() => {
        return pan.length > 0 || tin.length > 0 || accountNumber.length > 0;
    }, [pan, tin, accountNumber]);

    const isSubmitDisabled = !hasAnyField || !formState.isValid || isFetching;

    const onSubmit: SubmitHandler<CardSearchInputs> = (formData) => {
        setFilter({
            dpan: formData.dpan || '',
            tin: formData.tin || '',
            accountNumber: formData.accountNumber || '',
        });
        resetPagination();
        setSearchEnabled(true);
    };

    const onReset = () => {
        resetFilter();
        reset(defaultCardsFilter);
        queryClient.removeQueries({ queryKey: [QUERY_KEYS.CARDS_SEARCH] });
    };

    useEffect(() => {
        if (/^\d+$/.test(getValues('dpan') || '') && data && data.itemsList.length > 0 && data.itemsList[0].dpan) {
            setValue('dpan', data.itemsList[0].dpan);
        }
    }, [data, getValues, setValue]);

    return (
        <Styles.Container>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Styles.FormContent>
                    <CardInputField
                        disabled={isFetching}
                        style={{ width: 320 }}
                        dimension='s'
                        required
                        label='Номер карты / Dpan'
                        name='dpan'
                        control={control}
                        placeholder='Введите значение'
                        maxLength={16}
                        rules={{
                            validate: {
                                pan: (val) => {
                                    if (!val || val.length === 0) return true;
                                    if (val.length !== 16) return 'Номер карты - 16 символов';
                                    if (/^\d+$/.test(val)) {
                                        return luhnCheck(val) || 'Некорректный номер карты';
                                    }
                                    return /^[a-zA-Z0-9]{16}$/.test(val) || 'Использованы некорректные символы';
                                },
                            },
                        }}
                    />
                    <CardInputField
                        disabled={isFetching}
                        style={{ width: 320 }}
                        dimension='s'
                        label='ИНН'
                        placeholder='Введите значение'
                        name='tin'
                        required
                        control={control}
                        maxLength={10}
                        rules={{
                            validate: {
                                tin: (val) => {
                                    if (!val || val.length === 0) return true;
                                    return /^\d{10}$/.test(val) || 'ИНН - 10 цифр';
                                },
                            },
                        }}
                    />
                    <CardInputField
                        disabled={isFetching}
                        style={{ width: 320 }}
                        dimension='s'
                        label='Номер счета'
                        required
                        placeholder='Введите значение'
                        name='accountNumber'
                        control={control}
                        maxLength={16}
                        rules={{
                            validate: {
                                accountNumber: (val) => {
                                    if (!val || val.length === 0) return true;
                                    return /^\d{16}$/.test(val) || 'Номер счета - 16 цифр';
                                },
                            },
                        }}
                    />
                </Styles.FormContent>
                <Styles.ButtonsRow>
                    <WrButton dimension='m' type='submit' disabled={isSubmitDisabled}>
                        Найти
                    </WrButton>
                    <WrButton
                        onClick={onReset}
                        appearance='secondary'
                        dimension='m'
                        type='button'
                        disabled={isFetching}
                    >
                        Сбросить
                    </WrButton>
                </Styles.ButtonsRow>
            </form>
        </Styles.Container>
    );
}
