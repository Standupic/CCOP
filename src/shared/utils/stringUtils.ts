export type MaskingType = 'PHONE' | 'DATE' | 'TIN' | 'ACCOUNT';

/**
 * Парсит строку локализованного числа в стандартное число JavaScript.
 * @param {string} localizedString Строка числа в определенном формате локали.
 * @param {string} locale Локаль по-умолчанию 'ru'.
 * @returns {number} Разобранное число, или NaN, если парсинг не удался.
 */
export function parseLocalizedNumber(localizedString?: string, locale = 'ru'): number {
    if (!localizedString) return NaN;
    const formatter = new Intl.NumberFormat(locale);
    const parts = formatter.formatToParts(12345.67);

    // Определяем специфические для локали десятичный и групповые разделители.
    const decimalSeparator = parts.find((part) => part.type === 'decimal')?.value || '.';
    const groupSeparator = parts.find((part) => part.type === 'group')?.value || ',';

    // Удаляем групповые разделители и заменяем локализованный десятичный разделитель на стандартную точку.
    const standardFormatString = localizedString
        .replace(new RegExp(`\\${groupSeparator}`, 'g'), '')
        .replace(new RegExp(`\\${decimalSeparator}`), '.');

    // Используем Number.parseFloat или конструктор Number для преобразования строки стандартного формата в число.
    return Number.parseFloat(standardFormatString);
}

/**
 * Маскирует номер телефона, заменяя внутренние цифры на звёздочки.
 *
 * В зависимости от длины строки применяется разная схема маскировки:
 * - До 4 символов: все символы заменяются на '*'
 * - 5–7 символов: первый и последний символы сохраняются, остальные — '*'
 * - 8–9 символов: первый символ сохраняется, последние два — сохраняются, остальные — '*'
 * - 10–12 символов: первые два и последние два символа сохраняются, остальные — '*'
 * - 13+ символов: первые два и последние три символа сохраняются, остальные — '*'
 *
 * @param value — строка с номером телефона для маскировки
 * @returns маскированная строка с сохранёнными первыми и последними символами
 */
function maskPhoneNumber(value: string) {
    const len = value.length;

    if (len <= 4) {
        return '*'.repeat(len);
    } else if (len >= 5 && len <= 7) {
        return value[0] + '*'.repeat(len - 2) + value[len - 1];
    } else if (len >= 8 && len <= 9) {
        return value[0] + '*'.repeat(len - 3) + value.substring(len - 2);
    } else if (len >= 10 && len <= 12) {
        return value.substring(0, 2) + '*'.repeat(len - 4) + value.substring(len - 2);
    } else {
        return value.substring(0, 2) + '*'.repeat(len - 5) + value.substring(len - 3);
    }
}

/**
 * Генерирует маскированное значение на основе входного значения и типа маскирования.
 *
 * @param value - Значение для маскирования (строка или число). Если undefined, возвращается пустая строка из звёздочек.
 * @param type - Тип маскирования: 'PHONE', 'DATE', 'CONTRACT', 'TIN' или undefined (по умолчанию — общая маска).
 * @returns Маскированная строка, где часть символов заменена на '*'.
 *
 * - Для типа 'PHONE': применяется специальная маска для номера телефона.
 * - Для типа 'DATE': сохраняются первые символы, последние 4 заменяются на '*'.
 * - Для типа 'CONTRACT': сохраняются первые символы, последние 6 заменяются на '*', остальное сохраняется.
 * - Для типа 'TIN': сохраняются первые 2 и последние 2 символа, остальные заменяются на '*'.
 * - Для других типов или чисел: все символы заменяются на '*'.
 */
export function generateMaskedValue(value?: string | number, type?: MaskingType): string {
    const valueIsStr = typeof value === 'string';
    const defaultLen = 8;

    if (!valueIsStr) {
        return '*'.repeat(String(value).length);
    }

    const len = value.length;

    if (len === 0) {
        return '*'.repeat(defaultLen);
    }

    switch (type) {
        case 'PHONE':
            return maskPhoneNumber(value);
        case 'DATE':
            if (len <= 4) {
                return '*'.repeat(len);
            }
            return value.substring(0, len - 4) + '*'.repeat(4);
        case 'ACCOUNT':
            if (len <= 6) {
                return '*'.repeat(len);
            }
            return value.substring(0, len - 6) + '*'.repeat(6) + value.substring(len);
        case 'TIN':
            if (len <= 4) {
                return '*'.repeat(len);
            }
            return value.substring(0, 2) + '*'.repeat(len - 4) + value.substring(len - 2);
        default:
            return '*'.repeat(len);
    }
}
