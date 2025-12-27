import { SystemSearchOutline } from '@admiral-ds/icons';
import { Button } from '@admiral-ds/react-ui';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { useCardDetailsOperationsStore } from 'src/shared/store/useCardDetailsOperationsStore';

import { useGetOperationsCardDetails } from '~/shared/api/useGetOperationsCardDetails';
import { WrButton, WrDateField } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardDetailsOperationsSearchForm.styles';

interface OperationsSearchInputs {
    period: string;
}

export const CardDetailsOperationsSearchForm: React.FC = () => {
    const { setPeriod, period, setSearchEnabled, resetPagination } = useCardDetailsOperationsStore();
    const { handleSubmit, control, reset } = useForm<OperationsSearchInputs>({
        defaultValues: { period },
        mode: 'onChange',
    });
    const { isFetching } = useGetOperationsCardDetails();

    const onReset = () => {
        setPeriod('');
        reset({ period: '' });
    };

    const onSubmit: SubmitHandler<OperationsSearchInputs> = (data) => {
        setPeriod(data.period);
        resetPagination();
        setSearchEnabled(true);
    };

    return (
        <Styles.Container>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Styles.FormContent>
                    <Controller
                        name='period'
                        control={control}
                        disabled={isFetching}
                        rules={{
                            required: {
                                value: true,
                                message: 'Поле является обязательным',
                            },
                            validate: {
                                dateComplete: (val) => {
                                    if (val && /_/g.test(val)) {
                                        return 'Некорректная дата';
                                    }
                                    return true;
                                },
                            },
                        }}
                        render={({ field, fieldState }) => (
                            <WrDateField
                                label='Период'
                                type='date-range'
                                style={{ width: 320 }}
                                dimension='s'
                                {...field}
                                required
                                status={fieldState.isTouched && fieldState.error ? 'error' : undefined}
                                extraText={
                                    fieldState.isTouched && fieldState.error ? fieldState.error.message : undefined
                                }
                            />
                        )}
                    />
                    <Button
                        style={{ marginTop: '24px' }}
                        dimension='s'
                        type='submit'
                        iconStart={<SystemSearchOutline />}
                        displayAsSquare
                        disabled={isFetching}
                    />
                    <WrButton style={{ marginTop: '24px' }} appearance='secondary' onClick={onReset} dimension='s'>
                        Сбросить
                    </WrButton>
                </Styles.FormContent>
            </form>
        </Styles.Container>
    );
};
