import { currencyCodeMappingObj } from '../constants/currency';

/**
 * Функция для получения символа валюты по её коду.
 * @param code - Код валюты (например, 'USD', 'EUR').
 * @returns Символ валюты или пустая строка, если код не найден.
 */
export const currencyCodeMapping = (code?: string): string => {
    if (!code) return '';

    const currency = currencyCodeMappingObj[code];

    return currency ?? '';
};
