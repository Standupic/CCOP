import { ROUTES } from '../constants/routes';

export const routeUtils = {
    createRootRoute: function (): string {
        return ROUTES.ROOT;
    },
    createOperationsRoute: (): string => {
        return ROUTES.OPERATIONS;
    },
    createCardDetailsRoute: function (cardId: string, withParams = true): string {
        const params = withParams ? window.location.search : '';
        return `${ROUTES.CARD_DETAILS.replace(':cardId', cardId)}${params}`;
    },
    createCardDetailsOperationsRoute: function (cardId?: string, withParams = true): string {
        const params = withParams ? window.location.search : '';
        return cardId ? `${ROUTES.CARD_DETAILS_OPEARATIONS.replace(':cardId', cardId)}${params}` : ROUTES.ROOT;
    },
    createCardDetailsOperationDetailsRoute: function (cardId: string, operationId: string): string {
        return `${ROUTES.CARD_DETAILS_OPEARATIONS_DETAILS.replace(':cardId', cardId).replace(':operationId', operationId)}${window.location.search}`;
    },
    createCardDetailsLimitsRoute: function (cardId?: string): string {
        if (!cardId) {
            throw new Error(`Не удалось сформировать роут для деталей лимита\nCARD_ID: ${cardId};`);
        }
        return `${ROUTES.CARD_DETAILS_LIMITS.replace(':cardId', cardId)}`;
    },
    createLimitDetailsRoute: (cardId?: string, limitId?: string): string => {
        if (!cardId || !limitId) {
            throw new Error(
                `Не удалось сформировать роут для деталей лимита\nCARD_ID: ${cardId}; LIMIT_ID: ${limitId}`
            );
        }
        return `${ROUTES.CARD_DETAILS_LIMITS_DETAILS.replace(':cardId', cardId).replace(':limitId', limitId)}`;
    },
    createOperationDetailsRoute: (operId: string): string => {
        return `${ROUTES.OPERATION_DETAILS.replace(':operationId', operId)}${window.location.search}`;
    },
};

/**
 * Удаляет параметр запроса из текущего URL без перезагрузки страницы.
 * @param paramName - Имя параметра запроса, который нужно удалить.
 */
export function removeQueryParam(paramName: string): void {
    const url = new URL(window.location.href);
    const params = url.searchParams;

    params.delete(paramName);
    url.search = params.toString();
    window.history.replaceState(null, '', url.toString());
}
