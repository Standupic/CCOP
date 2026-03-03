import type { FC } from 'react';
import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { WrModal, WrModalTitle } from '~/shared/ui/AdmiralWrappers';
import { routeUtils } from '~/shared/utils/routesUtils';

import { CardStatusForm } from './CardStatusForm';

export const CardStatusModal: FC = () => {
    const [searchParams] = useSearchParams();
    const cardId = searchParams.get('cardStatusModal');
    const navigate = useNavigate();

    const onClose = () => {
        const route = routeUtils.createRootRoute();
        navigate(route);
    };

    if (!cardId) {
        return null;
    }

    return cardId ? (
        <WrModal onClose={onClose} aria-labelledby='modal-title' closeOnOutsideClick closeOnEscapeKeyDown>
            <WrModalTitle id='modal-title'>Смена статуса</WrModalTitle>

            <CardStatusForm closeModal={onClose} />
        </WrModal>
    ) : null;
};
