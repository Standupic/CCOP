declare const TEST_ENVIRONMENT: string;

declare const BUILD_VERSION: string;
export const ENV = {
    testEnvironment: TEST_ENVIRONMENT,
    buildVersion: BUILD_VERSION,
};

export enum API_URLS {
    CARDS_SEARCH = '/cards/search',
    CARD_DETAILS = '/cards/{cardId}',
}
