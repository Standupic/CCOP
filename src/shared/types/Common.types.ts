// Тип для PaginationDto
export interface PaginationDto {
    pageNumber: number;
    pageSize: number;
    totalItems?: number;
    totalPages?: number;
}

// Тип для SortingDto
export interface SortingDto {
    sortBy: string;
    sortDirection: SortDirectionEnum;
}

// Тип для SortDirectionEnum
export enum SortDirectionEnum {
    ASC = 'ASC',
    DESC = 'DESC',
}

// Тип для ErrorList
export interface ErrorList {
    errors: ErrorDto[];
}

// Тип для ErrorDto
export interface ErrorDto {
    code: string;
    message?: string;
    payload?: string;
}
