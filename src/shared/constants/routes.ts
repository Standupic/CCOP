export enum ROUTES {
    HOME = '/',
    ADMINISTRATION_OF_CARD_TRANSACTIONS = '/AdministrationOfCardTransactions',
    CARD_DETAILS = '/AdministrationOfCardTransactions/:cardId/details/',
    LIMIT_DETAILS = '/AdministrationOfCardTransactions/:cardId/details/limits/:limitId/',
    OPERATION_DETAILS = '/AdministrationOfCardTransactions/operations/:index/details/',
}
