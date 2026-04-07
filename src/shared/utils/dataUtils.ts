/**
 * Рекурсивно фильтрует объект, удаляя свойства со значением `undefined`, пустой строкой `''` или пустыми объектами `{}`.
 *
 * Функция не модифицирует исходный объект — возвращает новую копию.
 * Массивы не фильтруются и возвращаются как есть.
 * Поддерживает вложенные объекты.
 * Тип возвращаемого значения строго соответствует типу входного (благодаря generics).
 *
 * @template {object} T - Тип входного объекта (должен быть объектом, но не примитивом и не null)
 * @param {T} obj - Входной объект (не `null`, не примитив). Может быть обычным объектом или массивом.
 * @returns {T} - Новый объект того же типа, в котором удалены все свойства со значением `undefined`, `''` или пустыми объектами `{}`.
 * @throws {Error} - Если `obj` равен `null` или не является объектом (например, строка, число, boolean).
 *
 * @example
 * // Объект с пустым вложенным объектом
 * const obj1 = {
 *   name: 'Alice',
 *   settings: {}, // будет удалён
 *   profile: {
 *     bio: '',
 *     address: {
 *       street: 'Main St',
 *       zip: undefined
 *     }
 *   }
 * };
 * filterUndefined(obj1);
 * // → { name: 'Alice', profile: { address: { street: 'Main St' } } }
 *
 * @example
 * // Массив — не фильтруется
 * filterUndefined([1, undefined, '', 3]);
 * // → [1, undefined, '', 3]
 *
 * @example
 * // Пустой объект
 * filterUndefined({});
 * // → {}
 *
 * @example
 * // Ошибка: null
 * try {
 *   filterUndefined(null);
 * } catch (e) {
 *   console.error(e.message); // "Input must be an object"
 * }
 *
 * @note
 * - `null` не удаляется — только `undefined`, `''` и `{}`.
 * - Символьные ключи (`Symbol`) не обрабатываются — `for...in` их не перебирает.
 * - Для удаления `null` измените условие: `value !== undefined && value !== '' && value !== null`
 * - Для фильтрации массивов — используйте отдельную функцию.
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in|for...in}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray|Array.isArray}
 */
// eslint-disable-next-line sonarjs/cognitive-complexity
export function filterUndefined<T extends object>(obj: T): T {
    if (obj === null || typeof obj !== 'object') {
        throw new Error('Input must be an object');
    }

    // If it's an array, return as-is (skip filtering)
    if (Array.isArray(obj)) {
        return obj as unknown as T;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result: any = Array.isArray(obj) ? [] : {};

    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            if (value !== undefined && value !== '') {
                // Recursively filter nested objects, skip arrays
                if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                    const filteredValue = filterUndefined(value);
                    // Only include if the nested object is not empty after filtering
                    if (Object.keys(filteredValue).length > 0) {
                        result[key] = filteredValue;
                    }
                } else {
                    result[key] = value;
                }
            }
        }
    }

    return result as T;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getKeyByValue<T extends Record<string, any>>(obj: T, value: T[keyof T]): keyof T | undefined {
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key] === value) {
            return key as keyof T;
        }
    }
    return undefined;
}
