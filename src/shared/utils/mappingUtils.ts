import { currencyCodeMappingObj } from '../constants/currency';

export const currencyCodeMapping = (code?: string): string => {
    if (!code) return '';

    const currency = currencyCodeMappingObj[code];

    return currency ?? '';
};
