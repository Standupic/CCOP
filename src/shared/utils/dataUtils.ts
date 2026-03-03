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
            if (value !== undefined) {
                // Recursively filter nested objects, skip arrays
                if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                    result[key] = filterUndefined(value);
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
