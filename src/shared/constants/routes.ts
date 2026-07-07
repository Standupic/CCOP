export enum ROUTES {
    ROOT = '/',
    CARD_DETAILS = '/:cardId/cardDetails/',
    CARD_DETAILS_OPEARATIONS = '/:cardId/cardDetails/operations/',
    CARD_DETAILS_OPEARATIONS_DETAILS = '/:cardId/cardDetails/operations/:operationId/',
    CARD_DETAILS_LIMITS = '/:cardId/cardDetails/limits/',
    CARD_DETAILS_LIMITS_DETAILS = '/:cardId/cardDetails/limits/:limitId/',
    OPERATIONS = '/operations',
    OPERATION_DETAILS = '/operations/:operationId/details/',
}
