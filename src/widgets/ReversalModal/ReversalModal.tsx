import type { FC } from 'react';
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { WrModal, WrModalTitle } from '~/shared/ui/AdmiralWrappers';
import { ReversalForm, ReversalGreetings } from '~/widgets/ReversalModal';

import { ROUTES } from '../../shared/constants/routes';

export const ReversalModal: FC = () => {
    const [isConfirm, setIsConfirm] = useState(false);

    const [searchParams] = useSearchParams();
    const operationId = searchParams.get('modal');

    const { isFetching, data } = useGetOperationById(operationId ?? undefined);

    const navigate = useNavigate();

    const onClose = () => navigate(ROUTES.OPERATIONS);

    if (!operationId) {
        return null;
    }

    if (!data) {
        return null;
    }

    return operationId ? (
        <WrModal onClose={onClose} aria-labelledby='modal-title' closeOnOutsideClick closeOnEscapeKeyDown>
            <WrModalTitle id='modal-title'>Внимание</WrModalTitle>

            {isConfirm ? (
                <ReversalForm operation={data} isFetching={isFetching} closeModal={onClose} />
            ) : (
                <ReversalGreetings onClose={onClose} onNextStep={() => setIsConfirm(true)} />
            )}
        </WrModal>
    ) : null;
};
