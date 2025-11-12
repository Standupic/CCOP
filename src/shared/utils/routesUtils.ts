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
        const baseUrl = this.getBaseUrl();

        return baseUrl + window.location.search;
    },
    createCardDetailsUrl: function (cardId: string): string {
        const baseUrl = this.getBaseUrl();
        if (baseUrl === '/') {
            return `${ROUTES.CARD_DETAILS.replace(':cardId', cardId)}${window.location.search}`;
        }
        return `${baseUrl}${ROUTES.CARD_DETAILS.replace(':cardId', cardId)}${window.location.search}`;
    },
    createLimitDetailsUrl: (limitId: string): string => {
        return `${window.location.href}limits/${limitId}/`;
    },
};
