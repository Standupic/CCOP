import type { FC } from 'react';
import React from 'react';

import { WrButton, WrModalButtonPanel, WrModalContent } from '~/shared/ui/AdmiralWrappers';

interface ReversalGreetingsProps {
    onClose: () => void;
    onNextStep: () => void;
}

export const ReversalGreetings: FC<ReversalGreetingsProps> = ({ onClose, onNextStep }) => {
    return (
        <>
            <WrModalContent>Подтвердите формирование отмены на Reversal</WrModalContent>
            <WrModalButtonPanel>
                <WrButton appearance='primary' dimension='m' onClick={onNextStep}>
                    Продолжить
                </WrButton>
                <WrButton appearance='secondary' dimension='m' onClick={onClose}>
                    Закрыть
                </WrButton>
            </WrModalButtonPanel>
        </>
    );
};
