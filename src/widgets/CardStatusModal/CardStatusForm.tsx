import React, { useMemo } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import type { SetCardStatusQueryDto } from 'src/shared/model';

import { useCardsSearch } from '~/shared/api/useCardsSearch';
import { WrButton, WrModalButtonPanel, WrModalContent, WrSelect } from '~/shared/ui/AdmiralWrappers';
import { WrTextField } from '~/shared/ui/AdmiralWrappers/WrTextField';

interface CardStatusFormProps {
    closeModal: () => void;
}

export const CardStatusForm = ({ closeModal }: CardStatusFormProps): JSX.Element => {
    const { handleSubmit, control } = useForm<SetCardStatusQueryDto>({
        mode: 'onChange',
    });

    const [searchParams] = useSearchParams();
    const cardId = searchParams.get('cardStatusModal');
    const { data } = useCardsSearch();

    const currentStatus = useMemo(() => {
        console.log(data);
        const indx = data?.items.findIndex((card) => card.cardId == cardId);
        console.log(indx);
        if (indx === -1 || indx === undefined) return undefined;
        return data?.items[indx].status;
    }, [cardId, data?.items]);

    const onSubmit: SubmitHandler<SetCardStatusQueryDto> = async (data) => {
        console.log(data);
        closeModal();
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <WrModalContent>
                <Controller
                    control={control}
                    name='status'
                    rules={{ required: { value: true, message: 'Обязательное поле' } }}
                    render={({ field, fieldState }) => (
                        <WrSelect
                            dimension='s'
                            label='Статус карты'
                            placeholder={`Текущий статус ${currentStatus}`}
                            selectOptions={['1']}
                            required
                            displayClearIcon
                            {...field}
                            status={fieldState.error ? 'error' : undefined}
                            extraText={fieldState.error ? fieldState.error.message : undefined}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='comment'
                    render={({ field, fieldState }) => (
                        <WrTextField
                            dimension='m'
                            label='Основание'
                            title='Основание'
                            placeholder='Укажите причину'
                            required
                            {...field}
                            status={fieldState.error ? 'error' : undefined}
                            extraText={fieldState.error ? fieldState.error.message : undefined}
                        />
                    )}
                />
            </WrModalContent>
            <WrModalButtonPanel>
                <WrButton type='submit' dimension='s'>
                    Сменить статус
                </WrButton>
            </WrModalButtonPanel>
        </form>
    );
};
