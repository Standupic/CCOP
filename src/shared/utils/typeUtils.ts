/**
 * Добавляет указанный тип к каждому полю объекта.
 *
 * @template T - Исходный тип объекта.
 * @template AddedType - Тип, который будет добавлен к каждому полю объекта.
 */
export type AddTypeToFields<T, AddedType> = {
    [K in keyof T]: T[K] | AddedType;
};
