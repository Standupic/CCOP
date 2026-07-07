import type { FC } from 'react';
import React from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

import { WrModal, WrModalTitle } from '~/shared/ui/AdmiralWrappers';
import { routeUtils } from '~/shared/utils/routesUtils';

import { AddLimitForm } from './AddLimitForm';
import { EditLimitForm } from './EditLimitForm';

export const LimitModal: FC = () => {
    const [searchParams] = useSearchParams();
    const limitId = searchParams.get('limitModal');
    const { cardId } = useParams();
    const navigate = useNavigate();

    const onClose = () => {
        const route = cardId ? routeUtils.createCardDetailsLimitsRoute(cardId) : routeUtils.createRootRoute();
        navigate(route);
    };

    if (!limitId) {
        return null;
    }

    return limitId ? (
        <WrModal
            onClose={onClose}
            aria-labelledby='modal-title'
            closeOnOutsideClick
            closeOnEscapeKeyDown
            style={{ width: '80%' }}
        >
            <WrModalTitle id='modal-title'>
                {limitId === 'new' ? 'Установка лимита' : 'Редактировать лимит'}
            </WrModalTitle>

            {limitId === 'new' ? <AddLimitForm onClose={onClose} /> : <EditLimitForm onClose={onClose} />}
        </WrModal>
    ) : null;
};
