import { format as dateFormat } from 'date-fns';

import { DATE_FORMATS } from '../constants/formats';

/**
 * Возвращает дату без учета временной зоны.
 * Если параметр endOfDay установлен в true, устанавливает время до конца дня (23:59:59.999).
 *
 * @param date - Дата, которую нужно преобразовать.
 * @param endOfDay - Флаг, указывающий, нужно ли установить время до конца дня.
 * @returns Дата без учета временной зоны.
 */
export const dateWithoutOffset = (date: Date, endOfDay = false): Date => {
    const tzoffset = new Date().getTimezoneOffset() * 60000;
    const resultDate = new Date(date.getTime() - tzoffset);
    if (endOfDay) resultDate.setUTCHours(23, 59, 59, 999);
    return resultDate;
};

/**
 * Форматирует дату в строку согласно заданному формату.
 *
 * @param date - Дата для форматирования, может быть типа Date, строки или undefined.
 * @param format - Ключ формата из объекта DATE_FORMATS, по умолчанию 'STD_WITH_TIME'.
 * @returns Отформатированная строка даты или пустая строка, если дата не определена.
 */
export const formatDate = (
    date: Date | string | undefined,
    format: keyof typeof DATE_FORMATS = 'STD_WITH_TIME'
): string => {
    if (!date) {
        return '';
    }

    if (date === 'null' || date === null) {
        return date;
    }

    // 'dd.MM.yyyy HH:mm:ss'
    // "2023-10-05T14:48:00.000Z"

    if (typeof date === 'string') {
        const newDate = new Date(date.replace('Z', ''));
        return dateFormat(newDate, DATE_FORMATS[format]);
    }

    return dateFormat(date, DATE_FORMATS[format]);
};

/**
 * Проверяет, является ли переданная строка допустимой датой в формате ДД.ММ.ГГГГ, ДД/ММ/ГГГГ или ДД-ММ-ГГГГ.
 * @param dateString - Строка, представляющая дату.
 * @returns Кортеж, где первое значение булево, указывает на валидность даты, а второе - объект Date или undefined.
 */
export function isValidDateString(dateString: string): [boolean, Date | undefined] {
    // eslint-disable-next-line sonarjs/concise-regex
    const regex = /^(0?[1-9]|[12][0-9]|3[01])[./-](0?[1-9]|1[0-2])[./-]\d{4}$/;

    if (!regex.test(dateString)) {
        return [false, undefined];
    }

    const parts = dateString.split(/[./-]/);
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);

    const date = new Date(year, month - 1, day);

    const isValid = date.getFullYear() === year && date.getMonth() + 1 === month && date.getDate() === day;

    const isDateObjectValid = !isNaN(date.getTime());

    return [isValid && isDateObjectValid, date];
}
