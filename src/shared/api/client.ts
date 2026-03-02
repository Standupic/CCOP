import type { AxiosResponse } from 'axios';
import axios from 'axios';

import type {
    CardDetailDto,
    CardSearchQueryDto,
    CardSearchResultDto,
    DictionaryMccDto,
    DictionaryOksmDto,
    DictionaryOkvDto,
    FormsConfigurationDto,
    LimitDetailDto,
    LimitSearchQueryDto,
    LimitSearchResultDto,
    OperationDetailDto,
    OperationSearchQueryDto,
    OperationSearchResultDto,
    ReversalExecuteDto,
    ReversalExecutResultDto,
    SetCardStatusQueryDto,
    TaskDto,
} from '../model';
import type { AddLimitFormDto } from '../store/useAddLimitStore';
import { getApiUrl } from './config';
import { API_URL, getStand } from './urls';

export type ReversalRequestData = ReversalExecuteDto & { operationId: string };

export enum TaskStatus {
    PROCESS = 'PROCESS',
    COMPLETED = 'COMPLETED',
}

const apiAxiosClient = axios.create({
    baseURL: API_URL,
    headers: {
        'X-Client-Id': 'ERMO_K3@app.b2c.vtb.ru',
    },
    withCredentials: getStand() != 'dev',
});

apiAxiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error(`ERROR LOG`, {
            timestamp: new Date().toISOString(),
            level: 'error',
            message: error.message,
            url: error.config.url,
            method: error.config.method,
            status: error.response ? error.response.status : null,
            data: error.response ? error.response.data : null,
        });
        return Promise.reject(error);
    }
);

const searchCards = async (cardNum: string): Promise<CardSearchResultDto> => {
    const numericRegex = /^\d+$/;

    let req: CardSearchQueryDto;
    if (numericRegex.test(cardNum)) {
        req = { filter: { pan: cardNum }, pagination: { pageNumber: 1, pageSize: 25, totalPages: 1 } };
    } else {
        req = { filter: { dpan: cardNum }, pagination: { pageNumber: 1, pageSize: 25, totalPages: 1 } };
    }

    try {
        const resp = await apiAxiosClient.post<CardSearchQueryDto, AxiosResponse<CardSearchResultDto>>(
            getApiUrl('CARDS_SEARCH'),
            req
        );

        return resp.data;
    } catch (error) {
        throw new Error(`Во время запроса произошла ошибка: ${error}`);
    }
};

const fetchCardDetailsById = async (cardId?: string): Promise<CardDetailDto> => {
    try {
        const response: AxiosResponse<CardDetailDto> = await apiAxiosClient.get(getApiUrl('GET_CARD_BY_ID', cardId));
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса детальной информации по карте: ${error}`);
    }
};

const changeCardStatus = async (cardId?: string, body?: SetCardStatusQueryDto): Promise<null> => {
    try {
        const response: AxiosResponse<null> = await apiAxiosClient.post(getApiUrl('CHANGE_CARD_STATUS', cardId), body);
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время изменения статуса карты: ${error}`);
    }
};

const fetchOperationsByFilter = async (body: OperationSearchQueryDto): Promise<OperationSearchResultDto> => {
    try {
        const response: AxiosResponse<OperationSearchResultDto> = await apiAxiosClient.post(
            getApiUrl('OPERATIONS_SEARCH'),
            body
        );

        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса операций по карте: ${error}`);
    }
};

const fetchOperationById = async (operationId: string): Promise<OperationDetailDto> => {
    try {
        const response: AxiosResponse<OperationDetailDto> = await apiAxiosClient.get(
            getApiUrl('GET_OPERATION_BY_ID', operationId)
        );

        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса операций: ${error}`);
    }
};

const reversalOperation = async ({ operationId, ...body }: ReversalRequestData): Promise<ReversalExecutResultDto> => {
    try {
        const response: AxiosResponse<ReversalExecutResultDto> = await apiAxiosClient.post(
            getApiUrl('REVERSAL', operationId),
            body
        );

        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса операций по карте: ${error}`);
    }
};

const fetchLimits = async (query: LimitSearchQueryDto): Promise<LimitSearchResultDto> => {
    try {
        const response = await apiAxiosClient.post<LimitSearchQueryDto, AxiosResponse<LimitSearchResultDto>>(
            getApiUrl('LIMITS_SEARCH'),
            query
        );

        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса лимитов: ${error}`);
    }
};

const fetchLimitById = async (limitId: string): Promise<LimitDetailDto> => {
    try {
        const response: AxiosResponse<LimitDetailDto> = await apiAxiosClient.get(getApiUrl('GET_LIMIT_BY_ID', limitId));

        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время получения детальной информации по лимиту (ID: ${limitId}): ${error}`);
    }
};

const addLimit = async (body: AddLimitFormDto): Promise<LimitDetailDto> => {
    try {
        const response: AxiosResponse<LimitDetailDto> = await apiAxiosClient.post(getApiUrl('ADD_LIMIT'), body);
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время добавления лимита: ${error}`);
    }
};

const fetchRoles = async (): Promise<FormsConfigurationDto> => {
    try {
        const response: AxiosResponse<FormsConfigurationDto> = await apiAxiosClient.get(getApiUrl('ROLES'));
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время получения ролей: ${error}`);
    }
};

const getTask = async (): Promise<TaskDto> => {
    try {
        const response: AxiosResponse<TaskDto> = await apiAxiosClient.post(getApiUrl('TASKS'), {
            status: TaskStatus.PROCESS,
        });
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время получения номера задачи: ${error}`);
    }
};

const completeTask = async (id: string): Promise<TaskDto> => {
    try {
        const response: AxiosResponse<TaskDto> = await apiAxiosClient.post(getApiUrl('TASKS'), {
            id,
            status: TaskStatus.COMPLETED,
        });
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время завершения задачи: ${error}`);
    }
};

const getDictMcc = async (): Promise<DictionaryMccDto[]> => {
    try {
        const response: AxiosResponse<DictionaryMccDto[]> = await apiAxiosClient.get(getApiUrl('DICT_MCC'));
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время получения справочника MCC: ${error}`);
    }
};

const getDictOkv = async (): Promise<DictionaryOkvDto[]> => {
    try {
        const response: AxiosResponse<DictionaryOkvDto[]> = await apiAxiosClient.get(getApiUrl('DICT_OKV'));
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время получения справочника валют: ${error}`);
    }
};

const getDictOksm = async (): Promise<DictionaryOksmDto[]> => {
    try {
        const response: AxiosResponse<DictionaryOksmDto[]> = await apiAxiosClient.get(getApiUrl('DICT_OKSM'));
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время получения справочника стран: ${error}`);
    }
};

export const apiClient = {
    searchCards,
    fetchCardDetailsById,
    changeCardStatus,
    fetchOperationsByFilter,
    fetchOperationById,
    reversalOperation,
    fetchLimits,
    fetchLimitById,
    fetchRoles,
    getTask,
    completeTask,
    addLimit,
    getDictMcc,
    getDictOkv,
    getDictOksm,
};
