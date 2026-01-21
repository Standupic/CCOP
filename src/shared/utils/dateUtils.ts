import { format as dateFormat } from 'date-fns-tz';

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

    if (typeof date === 'string') {
        const newDate = new Date(date);
        return dateFormat(newDate, DATE_FORMATS[format]);
    }

    return dateFormat(date, DATE_FORMATS[format]);
};
