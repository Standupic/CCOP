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
