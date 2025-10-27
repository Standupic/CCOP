import type { AxiosResponse } from 'axios';
import axios from 'axios';

import { Operation } from '../mapper/Operation';
import type { CardDetailDto, CardSearchQueryDto, CardSearchResultDto } from '../types/CardsApi.types';
import type {
    OperationDetailsDto,
    OperationReversalDto,
    OperationReversalResultDto,
    OperationsSearchDto,
    OperationsSearchResult,
    OperationsSearchResultDto,
} from '../types/OperationsApi.types';
import { API_URLS } from './config';
import { API_URL } from './urls';

const apiAxiosClient = axios.create({
    baseURL: API_URL,
    // timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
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

const fetchOperationsByFilter = async (body: OperationsSearchDto): Promise<OperationsSearchResult> => {
    try {
        const response: AxiosResponse<OperationsSearchResultDto> = await apiAxiosClient.post(
            `/operations/search`,
            body
        );

        const items = response.data.items.map((item) => new Operation(item));

        return { ...response.data, items };
    } catch (error) {
        throw new Error(`Ошибка во время запроса операций по карте: ${error}`);
    }
};

const fetchOperationById = async (operationId: string): Promise<OperationDetailsDto> => {
    try {
        const response: AxiosResponse<OperationDetailsDto> = await apiAxiosClient.get(`/operations/${operationId}`);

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

export const apiClient = {
    searchCards,
    fetchCardDetailsById,
    fetchOperationsByFilter,
    fetchOperationById,
    reversalOperation,
};
