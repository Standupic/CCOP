import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import { WrButton, WrInputField } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './OperationsForm.styles';

interface FormFields {
    cardNum?: string;
    accNum?: string;
    period: string;
    rrn?: string;
    arn?: string;
    authCode?: string;
}

export const OperationsForm = (): JSX.Element => {
    const { register, handleSubmit } = useForm<FormFields>();

    // eslint-disable-next-line no-console
    const onSubmit: SubmitHandler<FormFields> = (data) => console.log(data);
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Styles.Container>
                <Styles.Row>
                    <WrInputField data-container-id='id1' label='Номер карты' {...register('cardNum')} />
                    <WrInputField data-container-id='id1' label='Номер счета' {...register('accNum')} />
                    <WrInputField required data-container-id='id1' label='Период' {...register('period')} />
                </Styles.Row>
                <Styles.Row>
                    <WrInputField data-container-id='id1' label='RRN' {...register('rrn')} />
                    <WrInputField data-container-id='id1' label='ARN' {...register('arn')} />
                    <WrInputField data-container-id='id1' label='Код авторизации' {...register('authCode')} />
                </Styles.Row>
                <Styles.Row>
                    <WrButton dimension='m' type='submit'>
                        Найти
                    </WrButton>
                    <WrButton appearance='secondary' dimension='m' type='reset'>
                        Сбросить
                    </WrButton>
                </Styles.Row>
            </Styles.Container>
        </form>
    );
};
