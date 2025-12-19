// Операция по карте
import type { PaginationDto, SortingDto } from './Common.types';

export interface OperationsFilterDto {
    cardId?: string;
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
    transactionLifePhase: string;
    transactionLocalDateTime: string;
    rrn: string;
    authorizationCode: string;
    arn: string;
    paymentSystem: string;
    transactionAmountValue: string;
    transactionAmountCurrency: TransactionalCurrency;
}

export interface OperationDetailsDto {
    operationId: '22ad7fa9-9a60-4f45-8df3-aa8b885f7880';
    dpan: 'string';
    maskedPan: '0619168478316945';
    transactionLifePhase: 'AUTH';
    transactionUndoState: 'NORMAL';
    transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00';
    operationStatus: 'APPROVED';
    financialInstructionStatus: 'COMPLETED';
    rrn: '513413504695';
    terminal: {
        merchantName: 'string';
        acquirerCountry: '643';
        name: '00005606';
        type: 'Pos';
        mcc: 5691;
    };
    customerChecks: {
        isCustomerPresent: true;
        isSignChecked: true;
        isTdsChecked: true;
    };
    cardEntryMode: 'Icc';
    tokenKind: 'CARD';
    arn: '79999995217716170000069';
    paymentSystem: 'MIR';
    transactionAmount: {
        value: '500000.00';
        currency: 'RUB';
    };
    transactionClearingAmount: {
        value: '500000.00';
        currency: 'RUB';
    };
    transactionKind: 'Cash';
    isAdviceTransaction: true;
    isReversalTransaction: true;
    reversalReason: 'Timeout';
    result: {
        resultMessage: 'Approved';
        authorizationCode: 'D4HJ91';
        declineReason: 'Клиринг невозможен: Операция не может быть обработана';
    };
    reversalReasonDescription: 'string';
    cardId: 'string';
    purpose: {
        description: 'Оплата ЖКХ';
    };
    source: {
        accountNumber: 'string';
    };
    target: {
        accountNumber: 'string';
    };
}

export interface OperationReversalDto {
    operationId: string;
    declineReason: string;
    amount: string;
}

export interface OperationReversalResultDto {
    declineReason: string;
    amount: string;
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
