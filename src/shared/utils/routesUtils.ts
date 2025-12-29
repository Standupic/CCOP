import { ROUTES } from '../constants/routes';

export const routeUtils = {
    createRootRoute: function (): string {
        return ROUTES.ROOT + window.location.search;
    },
    createOperationsRoute: (): string => {
        return ROUTES.OPERATIONS;
    },
    createCardDetailsRoute: function (cardId: string): string {
        return `${ROUTES.CARD_DETAILS.replace(':cardId', cardId)}${window.location.search}`;
    },
    createCardDetailsOperationsRoute: function (cardId?: string): string {
        return cardId
            ? `${ROUTES.CARD_DETAILS_OPEARATIONS.replace(':cardId', cardId)}${window.location.search}`
            : ROUTES.ROOT;
    },
    createCardDetailsOperationDetailsRoute: function (cardId: string, operationId: string): string {
        return `${ROUTES.CARD_DETAILS_OPEARATIONS_DETAILS.replace(':cardId', cardId).replace(':operationId', operationId)}${window.location.search}`;
    },
    createCardDetailsLimitsRoute: function (cardId: string): string {
        return `${ROUTES.CARD_DETAILS_LIMITS.replace(':cardId', cardId)}${window.location.search}`;
    },
    createLimitDetailsRoute: (limitId: string): string => {
        return `${ROUTES.CARD_DETAILS_LIMITS_DETAILS.replace(':limitId', limitId)}${window.location.search}`;
    },
    createOperationDetailsRoute: (operId: string): string => {
        return `${ROUTES.OPERATION_DETAILS.replace(':operationId', operId)}${window.location.search}`;
    },
};
