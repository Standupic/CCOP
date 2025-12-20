import { ROUTES } from '../constants/routes';

export const routeUtils = {
    getBaseUrl: (): string => {
        return ROUTES.HOME;
    },
    createRootUrl: function (): string {
        return ROUTES.HOME + window.location.search;
    },
    createOperationsUrl: (): string => {
        return ROUTES.OPERATIONS;
    },
    createCardDetailsUrl: function (cardId: string): string {
        return `${ROUTES.CARD_DETAILS.replace(':cardId', cardId)}${window.location.search}`;
    },
    createLimitDetailsUrl: (limitId: string): string => {
        return `${ROUTES.LIMIT_DETAILS.replace(':limitId', limitId)}${window.location.search}`;
    },
    createOperationDetailsUrl: (operId: string): string => {
        return `${ROUTES.OPERATION_DETAILS.replace(':operationId', operId)}${window.location.search}`;
    },
};
