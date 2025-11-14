import { ROUTES } from '../constants/routes';
import { useAppContext } from '../hooks/useAppContext';

export const routeUtils = {
    getBaseUrl: (): string => {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const { ermoState } = useAppContext();

        const baseUrl =
            ermoState && ermoState.ermoProps && ermoState.ermoProps.baseURL ? ermoState.ermoProps.baseURL : ROUTES.HOME;

        return baseUrl;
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
