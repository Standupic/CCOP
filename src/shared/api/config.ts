declare const API_URL: string;

declare const BUILD_VERSION: string;
export const ENV = {
    apiUrl: API_URL,
    buildVersion: BUILD_VERSION,
};

export enum API_URLS {
    CARDS_SEARCH = '/cards/search',
    CARD_DETAILS = '/cards/{cardId}',
}
