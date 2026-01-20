import type { FC } from 'react';
import React from 'react';
import { Controller, type SubmitHandler, useForm } from 'react-hook-form';
import type { OperationDetailDto } from 'src/shared/model';

import type { ReversalRequestData } from '~/shared/api/client';
import { useOperationReversal } from '~/shared/api/useOperationReversal';
import { WrButton, WrModalButtonPanel, WrModalContent, WrNumberInputField } from '~/shared/ui/AdmiralWrappers';
import { WrTextField } from '~/shared/ui/AdmiralWrappers/WrTextField';
import { DetailsField } from '~/shared/ui/DetailsField';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { Row } from '~/shared/ui/Row';
import { parseLocalizedNumber } from '~/shared/utils/stringUtils';

interface ReversalFormProps {
    operation: OperationDetailDto;
    isFetching: boolean;
}

interface ReversalFormState {
    amount: string;
    declineReason: string;
}

export const ReversalForm: FC<ReversalFormProps> = ({ operation }) => {
    const { mutate, isPending } = useOperationReversal();

    const { handleSubmit, control } = useForm<ReversalFormState>({
        defaultValues: { declineReason: '', amount: '' },
        mode: 'onChange',
    });

    const onSubmit: SubmitHandler<ReversalFormState> = (data) => {
        const body: ReversalRequestData = {
            operationId: operation.operationId,
            ...data,
        };
        mutate(body);
    };

    if (!operation.transactionAmount?.value) {
        return (
            <ErrorScreen
                errorMessage={`Значение суммы недоступно. Полная сумма: ${operation.transactionAmount?.value}`}
            />
        );
    }

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <WrModalContent>
                    <Row>
                        <DetailsField label='Полная сумма операции' value={operation.transactionAmount?.value} />
                    </Row>

                    <Controller
                        control={control}
                        name='amount'
                        rules={{
                            required: { value: true, message: 'Обязательное поле' },
                            max: {
                                value: Number(operation.transactionAmount?.value),
                                message: `Максимальная сумма: ${operation.transactionAmount?.value}`,
                            },
                            validate: (value) => {
                                const maxValue = parseLocalizedNumber(operation.transactionAmount?.value);
                                const parsedValue = parseLocalizedNumber(value);

                                if (isNaN(maxValue)) {
                                    return 'Неверное значение максимальной суммы';
                                }
                                if (isNaN(parsedValue)) {
                                    return 'Неверное значение суммы';
                                }
                                if (parsedValue > maxValue) {
                                    return `Максимальная сумма: ${maxValue}`;
                                }
                                return undefined;
                            },
                        }}
                        render={({ field, fieldState }) => (
                            <WrNumberInputField
                                {...field}
                                required
                                label='Сумма'
                                minValue={1}
                                status={fieldState.error ? 'error' : undefined}
                                extraText={fieldState.error ? fieldState.error.message : undefined}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name='declineReason'
                        rules={{ required: { value: true, message: 'Обязательное поле' } }}
                        render={({ field, fieldState }) => (
                            <WrTextField
                                {...field}
                                label='Основание'
                                required
                                minLength={3}
                                maxLength={1500}
                                status={fieldState.error ? 'error' : undefined}
                                extraText={fieldState.error ? fieldState.error.message : undefined}
                            />
                        )}
                    />
                </WrModalContent>

                <WrModalButtonPanel>
                    <WrButton type='submit' loading={isPending}>
                        Произвести отмену
                    </WrButton>
                </WrModalButtonPanel>
            </form>
        </>
    );
};
