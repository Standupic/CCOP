import { isValidDateString } from './dateUtils';

/**
 * Функция проверяет валидность номера с использованием алгоритма Луна.
 *
 * @param number - Строка, представляющая проверяемый номер.
 * @returns Возвращает true, если номер проходит проверку по алгоритму Луна, иначе false.
 */
export function luhnCheck(number: string): boolean {
    let sum = 0;
    let isSecond = false;

    for (let i = number.length - 1; i >= 0; i--) {
        let digit = parseInt(number[i], 10);

        if (isSecond) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        sum += digit;
        isSecond = !isSecond;
    }

    return sum % 10 === 0;
}

/**
 * Объект валидаторов для поля диапазона дат.
 */
export const dateRangeFieldValidators = {
    /**
     * Проверяет, содержит ли значение символ подчеркивания.
     * @param val - Строка для проверки.
     * @returns Возвращает true, если символ подчеркивания отсутствует, и строку с ошибкой в противном случае.
     */
    underscoreValidator: (val?: string): boolean | string => {
        if (val && /_/g.test(val)) {
            return 'Некорректная дата';
        }
        return true;
    },

    /**
     * Проверяет корректность диапазона дат.
     * @param val - Строка с диапазоном дат в формате "начальная дата - конечная дата".
     * @returns Возвращает true, если диапазон дат корректен, и строку с ошибкой в противном случае.
     */
    rangeValidator: (val?: string): boolean | string => {
        if (!val) {
            return true;
        }

        const [startStr, endStr] = val.split(' - ');
        const [startDateValid, startDate] = isValidDateString(startStr);
        const [endDateValid, endDate] = isValidDateString(endStr);

        if (!startDate || !endDate) {
            return 'Некорректная дата';
        }
        if (!startDateValid || !endDateValid) {
            return 'Некорректная дата';
        }
        if (startDate > endDate) {
            return 'Некорректная дата';
        }
        return true;
    },
};
