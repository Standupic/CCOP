import type { FC } from 'react';
import React from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

import { WrModal, WrModalTitle } from '~/shared/ui/AdmiralWrappers';
import { routeUtils } from '~/shared/utils/routesUtils';

import { CardStatusForm } from './CardStatusForm';

export const CardStatusModal: FC = () => {
    const { cardId: cardIdUrlParam } = useParams();
    const [searchParams] = useSearchParams();
    const cardId = searchParams.get('cardStatusModal');
    const navigate = useNavigate();

    const onClose = () => {
        const route = cardIdUrlParam
            ? routeUtils.createCardDetailsRoute(cardIdUrlParam, false)
            : routeUtils.createRootRoute();
        navigate(route);
    };

    if (!cardId) {
        return null;
    }

    return (
        <WrModal onClose={onClose} aria-labelledby='modal-title' closeOnOutsideClick closeOnEscapeKeyDown>
            <WrModalTitle id='modal-title'>Смена статуса</WrModalTitle>
            <CardStatusForm closeModal={onClose} source={cardIdUrlParam ? 'details' : 'search'} cardId={cardId} />
        </WrModal>
    );
};
