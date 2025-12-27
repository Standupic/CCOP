import type { FC } from 'react';
import React from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import type { OperationDetailDto } from 'src/shared/model';

import type { OperationReversalDto } from '~/shared/api/client';
import { useOperationReversal } from '~/shared/api/useOperationReversal';
import { WrButton, WrInputField, WrModalButtonPanel, WrModalContent } from '~/shared/ui/AdmiralWrappers';
import { WrTextField } from '~/shared/ui/AdmiralWrappers/WrTextField';
import { DetailsField } from '~/shared/ui/DetailsField';
import { Row } from '~/shared/ui/Row';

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

    const {
        handleSubmit,
        formState: { errors, isValid },
        register,
    } = useForm<ReversalFormState>({
        defaultValues: { declineReason: '', amount: '' },
        mode: 'onChange',
    });

    const onSubmit: SubmitHandler<ReversalFormState> = (data) => {
        const body: OperationReversalDto = {
            operationId: operation.operationId,
            ...data,
        };
        mutate(body);
    };

    console.log(errors);

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <WrModalContent>
                    <Row>
                        <DetailsField label='Полная сумма операции' value={operation.transactionAmount?.value} />
                        <DetailsField label='Доступная для отмены' value={operation.transactionClearingAmount?.value} />
                    </Row>

                    <WrInputField
                        {...register('amount', { required: true })}
                        required
                        label='Сумма'
                        extraText={errors.amount?.message}
                    />
                    <WrTextField label='Основание' required minLength={3} maxLength={1500} />
                </WrModalContent>

                <WrModalButtonPanel>
                    <WrButton type='submit' loading={isPending} disabled={isValid}>
                        Произвести отмену
                    </WrButton>
                </WrModalButtonPanel>
            </form>
        </>
    );
};
