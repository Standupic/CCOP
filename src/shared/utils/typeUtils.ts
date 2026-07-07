/**
 * Добавляет указанный тип к каждому полю объекта.
 *
 * @template T - Исходный тип объекта.
 * @template AddedType - Тип, который будет добавлен к каждому полю объекта.
 */
export type AddTypeToFields<T, AddedType> = {
    [K in keyof T]: T[K] | AddedType;
};

export type Primitive = string | number | bigint | boolean | null | undefined;

export type DeepNumberToString<T> = T extends number
    ? string | number // If T is a number, replace it with string
    : T extends Primitive // If T is any other primitive, keep its type
      ? T
      : T extends Array<infer U> // If T is an array, apply the type to its elements
        ? Array<DeepNumberToString<U>>
        : T extends object // If T is an object, map over its properties recursively
          ? { [P in keyof T]: DeepNumberToString<T[P]> }
          : T;

export type StringifyDeep<T> = T extends string
    ? T
    : T extends number | boolean | bigint
      ? string
      : T extends Array<infer U>
        ? Array<StringifyDeep<U>>
        : T extends object
          ? { [K in keyof T]: StringifyDeep<T[K]> } // Модификаторы ?, readonly сохраняются сами
          : T;
