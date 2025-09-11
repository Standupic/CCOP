export type AddTypeToFields<T, AddedType> = {
    [K in keyof T]: T[K] | AddedType;
};
