import { SystemSearchOutline } from '@admiral-ds/icons';
import type { InputFieldProps } from '@admiral-ds/react-ui';
import { Button } from '@admiral-ds/react-ui';
import type { UseMutateFunction } from '@tanstack/react-query';
import React from 'react';
import type { SubmitHandler, UseControllerProps } from 'react-hook-form';
import { useController, useForm } from 'react-hook-form';
import type { CardSearchResultDto } from 'src/shared/types/CardsApi.types';

import { WrInputField } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardsForm.styles';

interface CardSearchInputs {
    cardNum: string;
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

interface CardsFormProps {
    CardsSearchMutateFn: UseMutateFunction<CardSearchResultDto, Error, string, unknown>;
    loading: boolean;
}

export function CardsForm({ CardsSearchMutateFn, loading }: CardsFormProps): JSX.Element {
    const { handleSubmit, control } = useForm<CardSearchInputs>({ defaultValues: { cardNum: '' }, mode: 'onChange' });

    const onSubmit: SubmitHandler<CardSearchInputs> = (data) => {
        CardsSearchMutateFn(data.cardNum);
    };

    return (
        <Styles.Container>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Styles.FormContent>
                    <CardInputField
                        isLoading={loading}
                        style={{ width: 320 }}
                        dimension='s'
                        label='Номер карты / Dpan'
                        required
                        name='cardNum'
                        control={control}
                        maxLength={16}
                        rules={{
                            minLength: { value: 16, message: 'Номер карты состоит 16 символов' },
                        }}
                    />
                    <Button
                        style={{ marginTop: '24px' }}
                        dimension='s'
                        type='submit'
                        iconStart={<SystemSearchOutline />}
                        displayAsSquare
                        loading={loading}
                    />
                </Styles.FormContent>
            </form>
        </Styles.Container>
    );
}
