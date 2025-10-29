import { ROUTES } from '../constants/routes';

export const routeUtils = {
    createRootUrl: (): string => ROUTES.HOME + window.location.search,
    createCardDetailsUrl: (cardId: string): string => {
        return `${ROUTES.CARD_DETAILS.replace(':cardId', cardId)}${window.location.search}`;
    },
    createLimitDetailsUrl: (limitId: string): string => {
        return `${window.location.href}limits/${limitId}/`;
    },
};
