/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Рекурсивно фильтрует объект, удаляя свойства со значением `undefined`, пустой строкой `''`, пустыми объектами `{}` или пустыми массивами `[]`.
 *
 * Функция не модифицирует исходный объект — возвращает новую копию.
 * Поддерживает вложенные объекты и массивы.
 * Тип возвращаемого значения строго соответствует типу входного (благодаря generics).
 *
 * @template {object} T - Тип входного объекта (должен быть объектом, но не примитивом и не null)
 * @param {T} obj - Входной объект (не `null`, не примитив). Может быть обычным объектом или массивом.
 * @returns {T} - Новый объект того же типа, в котором удалены все свойства со значением `undefined`, `''`, `{}` или `[]`.
 * @throws {Error} - Если `obj` равен `null` или не является объектом (например, строка, число, boolean).
 *
 * @example
 * // Объект с пустым массивом
 * const obj1 = {
 *   name: 'Alice',
 *   tags: [], // будет удалён
 *   items: [1, '', undefined, []], // → [1]
 *   profile: {
 *     bio: '',
 *     address: {
 *       street: 'Main St',
 *       zip: undefined
 *     }
 *   }
 * };
 * filterUndefined(obj1);
 * // → { name: 'Alice', items: [1], profile: { address: { street: 'Main St' } } }
 *
 * @example
 * // Пустой массив
 * filterUndefined([]);
 * // → []
 *
 * @example
 * // Массив с пустыми элементами
 * filterUndefined([{}, '', undefined, []]);
 * // → []
 *
 * @example
 * // Массив с непустыми элементами
 * filterUndefined([1, {}, 'hello', []]);
 * // → [1, 'hello']
 *
 * @note
 * - `null` не удаляется — только `undefined`, `''`, `{}`, `[]`.
 * - Для удаления `null` измените условие: `value !== undefined && value !== '' && value !== null`
 * - Символьные ключи (`Symbol`) не обрабатываются — `for...in` их не перебирает.
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in|for...in}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray|Array.isArray}
 */
export function filterData<T extends object>(obj: T): T {
    if (obj === null || typeof obj !== 'object') {
        throw new Error('Input must be an object');
    }

    // Если это массив — фильтруем его элементы рекурсивно
    if (Array.isArray(obj)) {
        const filteredArray: any[] = [];
        for (const item of obj) {
            if (item !== undefined && item !== '') {
                let filteredItem: any;
                if (typeof item === 'object' && item !== null) {
                    filteredItem = filterData(item);
                    // Добавляем только если не пустой (для объектов и массивов)
                    if (Array.isArray(filteredItem)) {
                        if (filteredItem.length > 0) {
                            filteredArray.push(filteredItem);
                        }
                    } else if (Object.keys(filteredItem).length > 0) {
                        filteredArray.push(filteredItem);
                    }
                } else {
                    filteredArray.push(item);
                }
            }
        }
        return filteredArray as unknown as T;
    }

    // Обработка объекта
    const result: any = {};

    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            if (value !== undefined && value !== '') {
                if (typeof value === 'object' && value !== null) {
                    const filteredValue = filterData(value);
                    // Добавляем только если не пустой
                    if (Array.isArray(filteredValue)) {
                        if (filteredValue.length > 0) {
                            result[key] = filteredValue;
                        }
                    } else if (Object.keys(filteredValue).length > 0) {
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

export function getKeyByValue<T extends Record<string, any>>(obj: T, value: T[keyof T]): keyof T | undefined {
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key] === value) {
            return key as keyof T;
        }
    }
    return undefined;
}

/**
 * Сравнивает два объекта LimitDetailDto и возвращает строку с изменениями всех значимых полей
 * @param oldDto - старый объект лимита
 * @param newDto - новый объект лимита
 * @returns строка с изменениями в формате "field: oldValue -> newValue" для изменённых полей, или пустую строку, если изменений нет
 */
export function compareLimitDetailDto(
    oldDto: Record<string, any> | null,
    newDto: Record<string, any> | null,
    prefix = ''
): string {
    if (!oldDto || !newDto) {
        return '';
    }

    const changes: string[] = [];

    // Поля, которые не сравниваем (например, идентификаторы, дата изменения)
    const ignoreFields = new Set<string>([
        'limitId',
        'clientId',
        'productInstanceId',
        'groupCode',
        'holderId',
        'representativeId',
        'cardId',
        'sourceInfo',
        'productCode',
        'dateModify',
    ]);

    // Сравниваем все поля, кроме игнорируемых
    const keys = [...new Set([...Object.keys(oldDto), ...Object.keys(newDto)])];
    for (const key of keys) {
        if (ignoreFields.has(key)) continue;

        const oldValue = oldDto[key];
        const newValue = newDto[key];

        // Пропускаем
        if (oldValue === undefined && newValue === undefined) continue;
        if (oldValue === null && newValue === null) continue;
        if (Array.isArray(oldValue) && oldValue.length === 0 && newValue === undefined) continue;

        // VALUE IS OBJ
        if (
            typeof oldValue === 'object' &&
            !Array.isArray(oldValue) &&
            oldValue !== null &&
            typeof newValue === 'object' &&
            !Array.isArray(newValue) &&
            newValue !== null
        ) {
            changes.push(compareLimitDetailDto(oldValue, newValue, `${key}.`));
            // VALUES IS ARRAYS
        } else if (Array.isArray(oldValue) && Array.isArray(newValue)) {
            if (JSON.stringify(oldValue) !== JSON.stringify(newValue)) {
                const oldStr = `[${oldValue.map((x) => (typeof x === 'number' ? x.toString() : String(x))).join(', ')}]`;
                const newStr = `[${newValue.map((x) => (typeof x === 'number' ? x.toString() : String(x))).join(', ')}]`;
                changes.push(`${prefix}${key}: ${oldStr} -> ${newStr}`);
            }
        } else if (oldValue !== newValue) {
            // Сравниваем по значению
            changes.push(`${prefix}${key}: ${oldValue} -> ${newValue}`);
        }
    }

    const filteredChanges = changes.filter((val) => val !== '');
    return filteredChanges.length > 0 ? filteredChanges.join(',\n') : '';
}
