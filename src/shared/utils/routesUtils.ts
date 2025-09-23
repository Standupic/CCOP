import { ROUTES } from '../constants/routes';

export const routeUtils = {
    createRootUrl: (): ROUTES => ROUTES.HOME,
    createAdminOfCardTransUrl: (): ROUTES => ROUTES.ADMINISTRATION_OF_CARD_TRANSACTIONS,
    createCardDetailsUrl: (cardId: string): string => {
        return ROUTES.CARD_DETAILS.replace(':cardId', cardId);
    },
    createLimitDetailsUrl: (limitId: string): string => {
        return `${window.location.href}limits/${limitId}/`;
    },
};
