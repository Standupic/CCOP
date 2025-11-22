declare const BUILD_VERSION: string;
declare const MOCK: boolean;
export const ENV = {
    buildVersion: BUILD_VERSION,
    useMocks: MOCK,
};

export enum API_URLS {
    CARDS_SEARCH = '/cards/search',
    CARD_DETAILS = '/cards/{cardId}',
    LIMITS_SEARCH = '/limits/search',
    LIMIT_DETAILS = '/limits/{limitId}',
    ADD_LIMIT = '/limits',
    ROLES = '/forms/init',
    TASKS = '/tasks',
}
