import { ROUTES } from '../constants/routes';

export const routeUtils = {
    getBaseUrl: (): string => {
        return ROUTES.HOME;
    },
    createRootUrl: function (): string {
        return ROUTES.HOME + window.location.search;
    },
    createCardDetailsUrl: function (cardId: string): string {
        return `${ROUTES.CARD_DETAILS.replace(':cardId', cardId)}${window.location.search}`;
    },
    createLimitDetailsUrl: (limitId: string): string => {
        return `${window.location.href}limits/${limitId}/`;
    },
};
