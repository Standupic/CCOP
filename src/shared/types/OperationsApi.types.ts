// Операция по карте
import type { PaginationDto, SortingDto } from './Common.types';

export interface OperationsFilterDto {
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
export interface OperationsSearchDto {
    filter: OperationsFilterDto;
    sort?: SortingDto[];
    pagination?: PaginationDto;
}

export enum TransactionalCurrency {
    USD = 'USD',
    RUB = 'RUB',
}

export interface TransactionAmount {
    value: string;
    currency: TransactionalCurrency;
}

export interface OperationDto {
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

export interface IOperation {
    id: string;
    dpan: string;
    maskedPan: string;
    transactionLifePhase: 'AUTH';
    transactionLocalDateTime: string;
    rrn: string;
    authorizationCode: string;
    arn: string;
    paymentSystem: string;
    transactionAmountValue: string;
    transactionAmountCurrency: TransactionalCurrency;
}

// Тип для OperationsSearchResultDto
export interface OperationsSearchResultDto {
    items: OperationDto[];
    sort?: SortingDto[];
    pagination?: PaginationDto;
}

// Тип для OperationsSearchResult
export interface OperationsSearchResult {
    items: IOperation[];
    sort?: SortingDto[];
    pagination?: PaginationDto;
}
