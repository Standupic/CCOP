declare const BUILD_VERSION: string;
declare const MOCK: boolean;
export const ENV = {
    buildVersion: BUILD_VERSION,
    useMocks: MOCK,
};

export enum API_URLS {
    CARDS_SEARCH = '/cards/search',
    GET_CARD_BY_ID = '/cards/:cardId',
    UNMASK_CARD_INFO = '/cards/:cardId/sensitive',
    CHANGE_CARD_STATUS = '/cards/:cardId/status',
    LIMITS_SEARCH = '/limits/search',
    GET_LIMIT_BY_ID = '/limits/:limitId',
    ADD_LIMIT = '/limits',
    ROLES = '/forms/init',
    TASKS = '/tasks',
    OPERATIONS_SEARCH = `/operations/search`,
    GET_OPERATION_BY_ID = `/operations/:operationId`,
    UNMASK_OPERATION_INFO = '/operations/:operationId/sensitive',
    REVERSAL = `/operations/:operationId/reversal/execute`,
    DICT_MCC = '/dictionaries/mcc',
    DICT_OKV = '/dictionaries/okv',
    DICT_OKSM = '/dictionaries/oksm',
}

type ApiUrlsNames = keyof typeof API_URLS;

export function getApiUrl(
    apiUrlName:
        | 'GET_CARD_BY_ID'
        | 'GET_LIMIT_BY_ID'
        | 'GET_OPERATION_BY_ID'
        | 'REVERSAL'
        | 'CHANGE_CARD_STATUS'
        | 'UNMASK_CARD_INFO'
        | 'UNMASK_OPERATION_INFO',
    id?: string
): string;
export function getApiUrl(
    apiUrlName: Exclude<
        ApiUrlsNames,
        | 'GET_CARD_BY_ID'
        | 'GET_LIMIT_BY_ID'
        | 'GET_OPERATION_BY_ID'
        | 'REVERSAL'
        | 'CHANGE_CARD_STATUS'
        | 'UNMASK_CARD_INFO'
        | 'UNMASK_OPERATION_INFO'
    >
): string;

export function getApiUrl(apiUrlName: ApiUrlsNames, id?: string): string {
    switch (apiUrlName) {
        case 'CARDS_SEARCH':
            return API_URLS.CARDS_SEARCH;
        case 'GET_CARD_BY_ID':
            if (!id) throw new Error('ID is required for GET_CARD_BY_ID');
            return API_URLS.GET_CARD_BY_ID.replace(':cardId', id);
        case 'UNMASK_CARD_INFO':
            if (!id) throw new Error('ID is required for UNMASK_CARD_INFO');
            return API_URLS.UNMASK_CARD_INFO.replace(':cardId', id);
        case 'CHANGE_CARD_STATUS':
            if (!id) throw new Error('ID is required for GET_CARD_BY_ID');
            return API_URLS.CHANGE_CARD_STATUS.replace(':cardId', id);
        case 'LIMITS_SEARCH':
            return API_URLS.LIMITS_SEARCH;
        case 'GET_LIMIT_BY_ID':
            if (!id) throw new Error('ID is required for GET_LIMIT_BY_ID');
            return API_URLS.GET_LIMIT_BY_ID.replace(':limitId', id);
        case 'ADD_LIMIT':
            return API_URLS.ADD_LIMIT;
        case 'ROLES':
            return API_URLS.ROLES;
        case 'TASKS':
            return API_URLS.TASKS;
        case 'OPERATIONS_SEARCH':
            return API_URLS.OPERATIONS_SEARCH;
        case 'GET_OPERATION_BY_ID':
            if (!id) throw new Error('ID is required for GET_OPERATION_BY_ID');
            return API_URLS.GET_OPERATION_BY_ID.replace(':operationId', id);
        case 'UNMASK_OPERATION_INFO':
            if (!id) throw new Error('ID is required for UNMASK_OPERATION_INFO');
            return API_URLS.UNMASK_OPERATION_INFO.replace(':operationId', id);
        case 'REVERSAL':
            if (!id) throw new Error('ID is required for REVERSAL');
            return API_URLS.REVERSAL.replace(':operationId', id);
        case 'DICT_MCC':
            return API_URLS.DICT_MCC;
        case 'DICT_OKV':
            return API_URLS.DICT_OKV;
        case 'DICT_OKSM':
            return API_URLS.DICT_OKSM;
    }

    throw new Error(`Передан некорректный аргумент для формирования API URL ${apiUrlName}`);
}

export enum QUERY_KEYS {
    CARDS_SEARCH = 'cardsSearch',
    CARD_DETAILS = 'cardDetails',
    LIMITS = 'limits',
    LIMIT_DETAILS = 'limitDetails',
    OPERATION_DETAILS = 'operationDetails',
    OPERATIONS = 'operations',
    OPERATIONS_CARD_DETAILS = 'operationsCardDetails',
    TASK = 'task',
    ROLES = 'roles',
    DICT_MCC = 'mcc',
    DICT_OKV = 'okv',
    DICT_OKSM = 'oksm',
}
