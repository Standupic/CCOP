export type MaskingType =
    | 'PHONE'
    | 'DATE'
    | 'TIN'
    | 'ACCOUNT'
    | 'LAST_NAME'
    | 'PASSPORT_SERIES'
    | 'PASSPORT_NUMBER'
    | 'PASSPORT_ISSUE_NAME';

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
function maskPhoneNumber(value: string, len: number) {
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
 * Маскирует фамилию согласно заданным правилам:
 * - Для составных фамилий (с тире или пробелом): каждая часть маскируется как `ПервыйСимвол***ВторойСимвол`
 * - Для фамилий >7 символов: `ПервыйСимвол***ДваПоследних`
 * - Для фамилий 5–7 символов: `ПервыйСимвол + (*)*(длина-1)`
 * - Для фамилий <5 символов: `(*)*(длина)`
 *
 * @param value — исходная фамилия (строка)
 * @param len - длина строки
 * @returns маскированная фамилия
 */
function maskLastName(value: string, len: number) {
    if (!value || typeof value !== 'string') {
        return '';
    }

    // Проверка на наличие тире или пробела — составная фамилия
    const separatorMatch = value.match(/[-\s]/);
    if (separatorMatch) {
        const separator = separatorMatch[0];
        const parts = value.split(separator);

        if (parts.length < 2) {
            return value; // Некорректный формат, возвращаем как есть
        }

        // Маскируем каждую часть: первый символ + "***" + следующий за разделителем символ
        const maskedParts = parts.map((part) => {
            if (part.length === 0) return '';
            if (part.length === 1) return `${part}***`; // Случай: "А-Б" → "А***-Б***"
            return `${part[0]}***${part[1]}`; // Первый + "***" + второй символ
        });

        return maskedParts.join(separator);
    }

    // Простая фамилия (без разделителей)
    if (len > 7) {
        // >7: первый + "***" + два последних
        return `${value[0]}***${value.slice(-2)}`;
    } else if (len >= 5 && len <= 7) {
        // 5–7: первый + звёздочки на остальные (length - 1)
        return value[0] + '*'.repeat(len - 1);
    } else if (len < 5) {
        // <5: только звёздочки
        return '*'.repeat(len);
    }

    // Невозможный случай, но для полноты
    return '*'.repeat(len);
}

/**
 * Маскирует строку даты в зависимости от её длины.
 *
 * Если длина <= 4 — возвращает строку из звёздочек той же длины.
 * Если длина = 5 — возвращает первые 2 символа и 2 звёздочки.
 * В остальных случаях — сохраняет первые (len - 4) символов и заменяет последние 4 на звёздочки.
 *
 * @param value — исходная строка даты
 * @param len — длина строки, которую нужно маскировать
 * @returns маскированная строка
 */
function maskDate(value: string, len: number) {
    if (len <= 4) {
        return '*'.repeat(len);
    }
    if (len === 5) {
        return value.substring(0, 2) + '*'.repeat(2);
    }
    return value.substring(0, len - 4) + '*'.repeat(4);
}

/**
 * Маскирует строку, оставляя видимыми только первые len - 10 и последние 4 символа,
 * остальные символы заменяются на звёздочки. Если длина len <= 10, возвращает строку
 * из len звёздочек.
 *
 * @param value - исходная строка, которую необходимо маскировать
 * @param len - общая длина строки, используемая для определения позиций маскирования
 * @returns маскированная строка с сохранением первых и последних символов
 */
function maskAccount(value: string, len: number) {
    if (len <= 10) {
        return '*'.repeat(len);
    }
    return value.substring(0, len - 10) + '*'.repeat(6) + value.substring(len - 4);
}

/**
 * Маскирует ТИН (ИНН) строки, оставляя первые 2 и последние 2 символа видимыми,
 * остальные символы заменяя на звёздочки.
 * @param value - строка ТИНа, которую необходимо маскировать
 * @param len - длина строки ТИНа (должна быть не менее 4)
 * @returns маскированная строка в формате "XX******YY", где X — первые два символа, Y — последние два
 */
function maskTin(value: string, len: number) {
    if (len <= 4) {
        return '*'.repeat(len);
    }
    return value.substring(0, 2) + '*'.repeat(len - 4) + value.substring(len - 2);
}

function maskIssueName(value: string, len: number) {
    if (!value || value.length === 0) {
        return value;
    }

    // Шаг 1: Считаем число символов в поле
    // Шаг 2: Делим на 4, округляем до целого (Math.round)
    const startMask = Math.round(len / 4);

    // Шаг 3: Умножаем на 3 — это конец маскирования
    const endMask = startMask * 3;

    // Убедимся, что границы не выходят за пределы строки
    const safeStart = Math.max(0, startMask);
    const safeEnd = Math.min(len, endMask);

    // Шаг 4: Формируем результат
    // Часть до маскирования
    const prefix = value.substring(0, safeStart);
    // Часть после маскирования
    const suffix = value.substring(safeEnd);

    // Заменяем маскируемую часть на " ***** "
    const maskedPart = ' ***** ';

    return prefix + maskedPart + suffix;
}

/**
 * Генерирует маскированное значение на основе входного значения и типа маскирования.
 *
 * @param value - Значение для маскирования (строка или число). Если undefined, возвращается пустая строка из звёздочек.
 * @param type - Тип маскирования: 'PHONE', 'DATE', 'ACCOUNT', 'TIN' или undefined (по умолчанию — общая маска).
 * @returns Маскированная строка, где часть символов заменена на '*'.
 *
 * - Для типа 'PHONE': применяется специальная маска для номера телефона.
 * - Для типа 'DATE': сохраняются первые символы, последние 4 заменяются на '*'.
 * - Для типа 'ACCOUNT': сохраняются первые символы, последние 6 заменяются на '*', остальное сохраняется.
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
            return maskPhoneNumber(value, len);
        case 'DATE':
            return maskDate(value, len);
        case 'ACCOUNT':
            return maskAccount(value, len);
        case 'TIN':
            return maskTin(value, len);
        case 'LAST_NAME':
            return maskLastName(value, len);
        case 'PASSPORT_SERIES':
            return `${value.substring(0, 2)}${'*'.repeat(2)}`;
        case 'PASSPORT_NUMBER':
            return `${'*'.repeat(3)}${value.substring(3)}`;
        case 'PASSPORT_ISSUE_NAME':
            return maskIssueName(value, len);
        default:
            return '*'.repeat(len);
    }
}
