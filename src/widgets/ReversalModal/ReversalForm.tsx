import type { FC } from 'react';
import React, { useMemo } from 'react';
import { Controller, type SubmitHandler, useForm } from 'react-hook-form';
import { useConfirm } from 'src/shared/hooks/useConfirm';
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
    closeModal: () => void;
}

interface ReversalFormState {
    amount: string;
    declineReason: string;
}

enum CONFIRM_MESSAGES {
    KIND = 'Возможен уход клиента в тех. овер. Подтвердите формирование отмены',
    IS_REVERSAL = 'Подтвердите формирование отмены на Reversal',
    BOTH = 'Подтвердите формирование отмены на Reversal. Тип транзакции Return/Deposit/PaymentCredit',
}

const KIND_LIST = ['RETURN', 'DEPOSIT', 'PAYMENT_CREDIT'];

export const ReversalForm: FC<ReversalFormProps> = ({ operation, isFetching, closeModal }) => {
    const { mutate, isPending } = useOperationReversal();
    const message = useMemo(() => {
        const isRevers = operation.isReversalTransaction;
        const isKind = KIND_LIST.includes(operation.transactionKind);

        if (isRevers && isKind) {
            return CONFIRM_MESSAGES.BOTH;
        }
        if (isRevers) {
            return CONFIRM_MESSAGES.IS_REVERSAL;
        }
        if (isKind) {
            return CONFIRM_MESSAGES.KIND;
        }
        return '';
    }, [operation.isReversalTransaction, operation.transactionKind]);

    const [ConfirmDialog, confirm] = useConfirm(message);

    const { handleSubmit, control } = useForm<ReversalFormState>({
        defaultValues: { declineReason: '', amount: operation.transactionAmount?.value },
        mode: 'onChange',
    });

    const onSubmit: SubmitHandler<ReversalFormState> = async (data) => {
        if (message) {
            const ok = await confirm();
            if (!ok) return;
        }
        const body: ReversalRequestData = {
            operationId: operation.operationId,
            reversalReasonDescription: data.declineReason,
            transactionAmount: operation.transactionAmount,
            transactionAmountReversal: {
                value: data.amount,
                currency: operation.transactionAmount?.currency,
            },
        };
        mutate(body, {
            onSuccess: () => closeModal(),
        });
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
                                thousand=''
                                decimal='.'
                                disabled={operation.isReversalTransaction}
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
                                maxLength={40}
                                status={fieldState.error ? 'error' : undefined}
                                extraText={fieldState.error ? fieldState.error.message : undefined}
                            />
                        )}
                    />
                </WrModalContent>

                <WrModalButtonPanel>
                    <WrButton type='submit' loading={isPending || isFetching}>
                        Произвести отмену
                    </WrButton>
                </WrModalButtonPanel>
            </form>
            <ConfirmDialog />
        </>
    );
};
