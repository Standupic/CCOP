import type { AxiosResponse } from 'axios';
import axios from 'axios';

import type { CardsSearchReq, CardsSearchRes } from '../types/CardsApi.types';
import { API_URLS, ENV } from './config';

const apiAxiosClient = axios.create({
    baseURL: ENV.testEnvironment, // Замените на ваш базовый URL
    // timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

const makeCardsSearchRequest = async (cardNum: string): Promise<CardsSearchRes> => {
    const numericRegex = /^\d+$/;

    let req: CardsSearchReq;
    if (numericRegex.test(cardNum)) {
        req = { filter: { pan: cardNum } };
    } else {
        req = { filter: { dpan: cardNum } };
    }

    try {
        const resp = await apiAxiosClient.post<CardsSearchReq, AxiosResponse<CardsSearchRes>>(
            API_URLS.CARDS_SEARCH,
            req
        );

        return resp.data;
    } catch (error) {
        throw new Error(`Во время запроса произошла ошибка: ${error}`);
    }
};

export const apiClient = {
    searchCards: makeCardsSearchRequest,
};
