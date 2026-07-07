import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { DictionaryMccDto, DictionaryOksmDto, DictionaryOkvDto } from '../model';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const useGetDictMcc = (): UseQueryResult<DictionaryMccDto[], unknown> => {
    const query = useQuery({
        queryKey: [QUERY_KEYS.DICT_MCC],
        queryFn: async () => {
            const response = await apiClient.getDictMcc();

            return response;
        },
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: Infinity,
    });

    return query;
};

export const useGetDictOkv = (): UseQueryResult<DictionaryOkvDto[], unknown> => {
    const query = useQuery({
        queryKey: [QUERY_KEYS.DICT_OKV],
        queryFn: async () => {
            const response = await apiClient.getDictOkv();

            return response;
        },
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: Infinity,
    });

    return query;
};

export const useGetDictOksm = (): UseQueryResult<DictionaryOksmDto[], unknown> => {
    const query = useQuery({
        queryKey: [QUERY_KEYS.DICT_OKSM],
        queryFn: async () => {
            const response = await apiClient.getDictOksm();

            return response;
        },
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: Infinity,
    });

    return query;
};
