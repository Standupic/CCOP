import type { AxiosResponse } from 'axios';
import axios from 'axios';

import type { IOperation } from '../mapper/Operation';
import { Operation } from '../mapper/Operation';
import type {
    CardDetailDto,
    CardSearchQueryDto,
    CardSearchResultDto,
    FormsConfigurationDto,
    LimitFilterDto,
    LimitSearchQueryDto,
    LimitSearchResultDto,
    OperationDetailDto,
    OperationSearchQueryDto,
    OperationSearchResultDto,
    TaskDto,
} from '../model';
import { API_URLS } from './config';
import { API_URL, getStand } from './urls';

export interface OperationSearchResult extends Omit<OperationSearchResultDto, 'items'> {
    items: IOperation[];
}

export interface OperationReversalDto {
    operationId: string;
    declineReason: string;
    amount: string;
}

export interface OperationReversalResultDto {
    declineReason: string;
    amount: string;
}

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
            API_URLS.CARDS_SEARCH,
            req
        );

        return resp.data;
    } catch (error) {
        throw new Error(`Во время запроса произошла ошибка: ${error}`);
    }
};

const fetchCardDetailsById = async (cardId?: string): Promise<CardDetailDto> => {
    try {
        const response: AxiosResponse<CardDetailDto> = await apiAxiosClient.get(`/cards/${cardId}`);
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса детальной информации по карте: ${error}`);
    }
};

const fetchOperationsByFilter = async (body: OperationSearchQueryDto): Promise<OperationSearchResult> => {
    try {
        const response: AxiosResponse<OperationSearchResultDto> = await apiAxiosClient.post(`/operations/search`, body);

        const items = response.data.items.map((item) => new Operation(item));

        return { ...response.data, items };
    } catch (error) {
        throw new Error(`Ошибка во время запроса операций по карте: ${error}`);
    }
};

const fetchOperationById = async (operationId: string): Promise<OperationDetailDto> => {
    try {
        const response: AxiosResponse<OperationDetailDto> = await apiAxiosClient.get(`/operations/${operationId}`);

        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса операций: ${error}`);
    }
};

const reversalOperation = async ({
    operationId,
    ...body
}: OperationReversalDto): Promise<OperationReversalResultDto> => {
    try {
        const response: AxiosResponse<OperationReversalResultDto> = await apiAxiosClient.post(
            `/operations/${operationId}/reversal`,
            body
        );

        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса операций по карте: ${error}`);
    }
};

const fetchLimits = async (filter: LimitFilterDto): Promise<LimitSearchResultDto> => {
    try {
        const response = await apiAxiosClient.post<LimitSearchQueryDto, AxiosResponse<LimitSearchResultDto>>(
            API_URLS.LIMITS_SEARCH,
            {
                filter: filter,
                pagination: {
                    pageNumber: 1,
                    pageSize: 25,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса лимитов: ${error}`);
    }
};

const fetchRoles = async (): Promise<FormsConfigurationDto> => {
    try {
        const response: AxiosResponse<FormsConfigurationDto> = await apiAxiosClient.get(API_URLS.ROLES);
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время получения ролей: ${error}`);
    }
};

const getTask = async (): Promise<TaskDto> => {
    try {
        const response: AxiosResponse<TaskDto> = await apiAxiosClient.post(API_URLS.TASKS, {
            status: TaskStatus.PROCESS,
        });
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время получения номера задачи: ${error}`);
    }
};

const completeTask = async (id: string): Promise<TaskDto> => {
    try {
        const response: AxiosResponse<TaskDto> = await apiAxiosClient.post(API_URLS.TASKS, {
            id,
            status: TaskStatus.COMPLETED,
        });
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время завершения задачи: ${error}`);
    }
};

export const apiClient = {
    searchCards,
    fetchCardDetailsById,
    fetchOperationsByFilter,
    fetchOperationById,
    reversalOperation,
    fetchLimits,
    fetchRoles,
    getTask,
    completeTask,
};
