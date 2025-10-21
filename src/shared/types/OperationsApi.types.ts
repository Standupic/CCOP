// Операция по карте
import type { PaginationDto, SortingDto } from './Common.types';

export interface CardOperationsFilterDto {
    cardId: string;
    pan?: string;
    accountNumber?: string;
    rrn?: string;
    arn?: string;
    authorizationCode?: string;
    from: string;
    to: string;
}

// Поиск операций по карте
export interface CardOperationsSearchDto {
    filter: CardOperationsFilterDto;
    sort?: SortingDto[];
    pagination?: PaginationDto;
}

export interface TransactionAmount {
    value: '500000.00';
    currency: 'RUB';
}

export interface CardOperationDto {
    operationId: string;
    dpan: string;
    maskedPan: string;
    transactionLifePhase: 'AUTH';
    transactionLocalDateTime: string;
    rrn: string;
    authorizationCode: string;
    arn: string;
    paymentSystem: string;
    transactionAmount: TransactionAmount;
}

// Тип для CardOperationsSearchResultDto
export interface CardOperationsSearchResultDto {
    items: CardOperationDto[];
    sort?: SortingDto[];
    pagination?: PaginationDto;
}
