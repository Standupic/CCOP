import React from 'react';
import type { CardPlasticDto, CardStatusEnum } from 'src/shared/types/CardsApi.types';

import { WrPill, WrT } from '~/shared/ui/AdmiralWrappers';

import { CardPill } from '../CardPill';
import * as Styles from './CardNumberPills.styles';

interface CardNumberPillsProps {
    maskedCardNumber?: string;
    plastics?: CardPlasticDto[];
    cardStatus?: CardStatusEnum;
}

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

export const CardNumberPills = ({
    plastics,
    maskedCardNumber,

    cardStatus,
}: CardNumberPillsProps): JSX.Element => {
    return (
        <Styles.Container>
            <WrT font='Header/H6'>{`Карта ${maskedCardNumber || ''}`}</WrT>
            <Styles.Pills>
                {cardStatus && (
                    <WrPill
                        backgroundColor='Cyan/Cyan 70'
                        fontColor='Special/Static White'
                        text={statusMaping[cardStatus]}
                    />
                )}
                {plastics?.map((value, index) => (
                    <CardPill key={index} type={value.plasticType} logisticStatus={value.statusLogistic} />
                ))}
            </Styles.Pills>
        </Styles.Container>
    );
};
