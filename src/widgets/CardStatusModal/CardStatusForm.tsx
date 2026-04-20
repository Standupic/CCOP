import React, { useMemo } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { cardStatusRusList, cardStatusRusListOnlyClosed } from 'src/shared/constants/enumLists';
import { CARD_STATUS_MAPPING } from 'src/shared/constants/uiMappings';
import { useConfirm } from 'src/shared/hooks/useConfirm';
import type { CardStatusEnum, SetCardStatusQueryDto } from 'src/shared/model';

import { useCardsSearch } from '~/shared/api/useCardsSearch';
import useChangeCardStatus from '~/shared/api/useChangeCardStatus';
import { WrButton, WrModalButtonPanel, WrModalContent, WrSelect } from '~/shared/ui/AdmiralWrappers';
import { WrTextField } from '~/shared/ui/AdmiralWrappers/WrTextField';
import { getKeyByValue } from '~/shared/utils/dataUtils';

interface CardStatusFormProps {
    closeModal: () => void;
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

const message = (dpan?: string) => `Действительно ли вы хотите сменить сатутс у карты ${dpan ?? ''}?`;

export const CardStatusForm = ({ closeModal }: CardStatusFormProps): JSX.Element => {
    const { handleSubmit, control } = useForm<SetCardStatusQueryDto>({
        mode: 'onChange',
    });

    const [searchParams] = useSearchParams();
    const cardId = searchParams.get('cardStatusModal');
    const { data: cardData } = useCardsSearch();
    const { mutate, isPending } = useChangeCardStatus({ callbackFn: closeModal });

    const currentCard = useMemo(() => {
        const indx = cardData?.itemsList.findIndex((card) => card.cardId == cardId);
        if (indx === -1 || indx === undefined) return undefined;
        return cardData?.itemsList[indx];
    }, [cardId, cardData?.itemsList]);

    const [ConfirmDialog, confirm] = useConfirm(message(currentCard?.dpan));

    const onSubmit: SubmitHandler<SetCardStatusQueryDto> = async (data) => {
        const ok = await confirm();
        if (!ok) return;
        if (!cardId) throw new Error(`Отсутствует кард айди: ${cardId}`);
        const status = getKeyByValue(CARD_STATUS_MAPPING, data.status);
        if (!status) throw new Error(`Не удалось прочитать статус: ${status}`);
        mutate({ cardId: cardId, body: { status: status, comment: data.comment, oldStatus: currentCard?.status } });
    };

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
                                placeholder={`Текущий статус: ${currentCard?.status}`}
                                selectOptions={statusList[currentCard?.status ?? 'CLOSED']}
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
                                maxLength={100}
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
