import type { FC } from 'react';
import React from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { WrModal, WrModalTitle } from '~/shared/ui/AdmiralWrappers';
import { routeUtils } from '~/shared/utils/routesUtils';
import { ReversalForm } from '~/widgets/ReversalModal';

export const ReversalModal: FC = () => {
    const [searchParams] = useSearchParams();
    const operationId = searchParams.get('modal');
    const { cardId } = useParams();
    const navigate = useNavigate();

    const { isFetching, data } = useGetOperationById(operationId ?? undefined);

    const onClose = () => {
        const route = cardId
            ? routeUtils.createCardDetailsOperationsRoute(cardId, false)
            : routeUtils.createOperationsRoute();
        navigate(route);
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
