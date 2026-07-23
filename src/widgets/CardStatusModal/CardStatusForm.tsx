import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { cardStatusRusList, cardStatusRusListOnlyClosed } from 'src/shared/constants/enumLists';
import { CARD_STATUS_MAPPING } from 'src/shared/constants/uiMappings';
import type { CardStatusFormSource } from 'src/shared/hooks/useCardStatusForm';
import { useCardStatusForm } from 'src/shared/hooks/useCardStatusForm';
import { useConfirm } from 'src/shared/hooks/useConfirm';
import type { CardStatusEnum, SetCardStatusQueryDto } from 'src/shared/model';

import useChangeCardStatus from '~/shared/api/useChangeCardStatus';
import { WrButton, WrModalButtonPanel, WrModalContent, WrSelect, WrSpinner } from '~/shared/ui/AdmiralWrappers';
import { WrTextField } from '~/shared/ui/AdmiralWrappers/WrTextField';
import { getKeyByValue } from '~/shared/utils/dataUtils';

interface CardStatusFormProps {
    closeModal: () => void;
    cardId: string;
    source: CardStatusFormSource;
}

const statusList: Record<CardStatusEnum, string[]> = {
    ACTIVE: cardStatusRusList,
    BLOCKED: cardStatusRusList,
    DEACTIVATED: cardStatusRusList,
    LOCKED: cardStatusRusList,
    LOST: cardStatusRusList,
    NEW: cardStatusRusList,
    STOLEN: cardStatusRusListOnlyClosed,
    DAMAGED: cardStatusRusListOnlyClosed,
    COMPROMISED: cardStatusRusListOnlyClosed,
    CLOSED: [],
};

const message = (dpan?: string) => `Действительно ли вы хотите сменить статус у карты ${dpan ?? ''}?`;

export const CardStatusForm = ({ closeModal, cardId, source }: CardStatusFormProps): JSX.Element => {
    const { handleSubmit, control } = useForm<SetCardStatusQueryDto>({
        mode: 'onChange',
    });

    const currentCard = useCardStatusForm(source, cardId);
    const { mutate, isPending } = useChangeCardStatus({ callbackFn: closeModal });
    const currentStatus: CardStatusEnum = currentCard?.status ?? 'CLOSED';

    const [ConfirmDialog, confirm] = useConfirm(message(currentCard?.dpan));

    const onSubmit: SubmitHandler<SetCardStatusQueryDto> = async (data) => {
        const ok = await confirm();
        if (!ok) return;
        const status = getKeyByValue(CARD_STATUS_MAPPING, data.status);
        if (!status) throw new Error(`Не удалось прочитать статус: ${status}`);
        mutate({ cardId, body: { status, comment: data.comment, oldStatus: currentCard?.status } });
    };

    if (!currentCard) {
        return (
            <WrModalContent style={{ display: 'flex', justifyContent: 'center', padding: '24px' }}>
                <WrSpinner dimension='m' />
            </WrModalContent>
        );
    }

    return (
        <>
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
                                placeholder={`Текущий статус: ${currentCard.status}`}
                                selectOptions={statusList[currentStatus]}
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
                        rules={{ required: { value: true, message: 'Обязательное поле' } }}
                        render={({ field, fieldState }) => (
                            <WrTextField
                                dimension='m'
                                label='Основание'
                                title='Основание'
                                placeholder='Укажите причину'
                                required
                                {...field}
                                maxLength={255}
                                status={fieldState.error ? 'error' : undefined}
                                extraText={fieldState.error ? fieldState.error.message : undefined}
                            />
                        )}
                    />
                </WrModalContent>
                <WrModalButtonPanel>
                    <WrButton disabled={isPending} type='submit' dimension='s'>
                        Сменить статус
                    </WrButton>
                </WrModalButtonPanel>
            </form>
            <ConfirmDialog />
        </>
    );
};
