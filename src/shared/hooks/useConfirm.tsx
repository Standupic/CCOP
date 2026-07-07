import React from 'react';
import { useState } from 'react';

import { WrButton, WrModal, WrModalButtonPanel, WrModalContent } from '../ui/AdmiralWrappers';

export const useConfirm = (title: string, message?: string): [() => JSX.Element, () => Promise<unknown>] => {
    const [promise, setPromise] = useState<{
        resolve: (value: boolean) => void;
    } | null>(null);

    const confirm = () => {
        return new Promise((resolve) => {
            setPromise({ resolve });
        });
    };

    const handleClose = () => {
        setPromise(null);
    };

    const handleConfirm = () => {
        promise?.resolve(true);
        handleClose();
    };

    const handleCancel = () => {
        promise?.resolve(false);
        handleClose();
    };

    const ConfirmationDialog = () =>
        promise != null ? (
            <WrModal>
                <WrModalContent>{title}</WrModalContent>
                {message && <WrModalContent>{message}</WrModalContent>}
                <WrModalButtonPanel>
                    <WrButton appearance='primary' dimension='m' onClick={handleConfirm}>
                        Продолжить
                    </WrButton>
                    <WrButton appearance='secondary' dimension='m' onClick={handleCancel}>
                        Закрыть
                    </WrButton>
                </WrModalButtonPanel>
            </WrModal>
        ) : (
            <></>
        );

    return [ConfirmationDialog, confirm];
};
