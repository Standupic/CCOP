import type { FC } from 'react';
import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { WrModal, WrModalTitle } from '~/shared/ui/AdmiralWrappers';
import { ReversalForm } from '~/widgets/ReversalModal';

export const ReversalModal: FC = () => {
    const [searchParams] = useSearchParams();
    const operationId = searchParams.get('modal');

    const { isFetching, data } = useGetOperationById(operationId ?? undefined);

    const navigate = useNavigate();

    const onClose = () => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.delete('modal');
        navigate(`${location.pathname}?${newSearchParams.toString()}`, { replace: true });
    };

    if (!operationId) {
        return null;
    }

    if (!data) {
        return null;
    }

    return operationId ? (
        <WrModal onClose={onClose} aria-labelledby='modal-title' closeOnOutsideClick closeOnEscapeKeyDown>
            <WrModalTitle id='modal-title'>Внимание</WrModalTitle>

            <ReversalForm operation={data} isFetching={isFetching} closeModal={onClose} />
        </WrModal>
    ) : null;
};
