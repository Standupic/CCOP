import React from 'react';
import { useParams } from 'react-router-dom';
import type { CardStatusEnum } from 'src/shared/model';

import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import { WrPill, WrT } from '~/shared/ui/AdmiralWrappers';

import { CardPill } from '../CardPill';
import * as Styles from './CardNumberPills.styles';

const statusMaping: Record<CardStatusEnum, string> = {
    ACTIVE: 'Активная',
    BLOCKED: 'Заблокирована банком',
    CLOSED: 'Закрыта',
    COMPROMISED: 'Скомпрометирована',
    DAMAGED: 'Испорчена',
    DEACTIVATED: '',
    LOCKED: 'Не активирована',
    LOST: 'Потеряна',
    NEW: 'Новая',
    STOLEN: 'Украдена',
};

export const CardNumberPills = (): JSX.Element => {
    const { cardId } = useParams();
    const { data } = useGetCardDetails({ cardId });

    const maskedCardNumber = data?.maskedPan || data?.dpan || '-';

    return (
        <Styles.Container>
            <WrT font='Header/H6'>{`Карта ${maskedCardNumber || ''}`}</WrT>
            <Styles.Pills>
                {data?.status && (
                    <WrPill
                        backgroundColor='Cyan/Cyan 70'
                        fontColor='Special/Static White'
                        text={statusMaping[data?.status]}
                    />
                )}
                {data?.plastics?.map((value, index) => (
                    <CardPill key={index} type={value.plasticType} logisticStatus={value.statusLogistic} />
                ))}
            </Styles.Pills>
        </Styles.Container>
    );
};
