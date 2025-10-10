import type { AxiosResponse } from 'axios';
import axios from 'axios';

import type { CardDetailDto, CardSearchQueryDto, CardSearchResultDto } from '../types/CardsApi.types';
import { API_URLS, ENV } from './config';

const apiAxiosClient = axios.create({
    baseURL: ENV.testEnvironment, // Замените на ваш базовый URL
    // timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

const searchCards = async (cardNum: string): Promise<CardSearchResultDto> => {
    const numericRegex = /^\d+$/;

    let req: CardSearchQueryDto;
    if (numericRegex.test(cardNum)) {
        req = { filter: { pan: cardNum }, pagination: { pageNumber: 1, pageSize: 25 } };
    } else {
        req = { filter: { dpan: cardNum }, pagination: { pageNumber: 1, pageSize: 25 } };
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

export const fetchCardDetailsById = async (cardId?: string): Promise<CardDetailDto> => {
    try {
        const response: AxiosResponse<CardDetailDto> = await apiAxiosClient.get(`/cards/${cardId}`);
        return response.data;
    } catch (error) {
        throw new Error(`Ошибка во время запроса детальной информации по карте: ${error}`);
    }
};

export const apiClient = {
    searchCards: searchCards,
    fetchCardDetailsById: fetchCardDetailsById,
};
