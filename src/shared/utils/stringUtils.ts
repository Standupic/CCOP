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
