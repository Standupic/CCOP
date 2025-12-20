import type { OperationDto, TransactionalCurrency } from '../types/OperationsApi.types';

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

export class Operation implements IOperation {
    id: string;
    arn: string;
    authorizationCode: string;
    dpan: string;
    maskedPan: string;
    paymentSystem: string;
    rrn: string;
    transactionAmountCurrency: TransactionalCurrency;
    transactionAmountValue: string;
    transactionLifePhase: string;
    transactionLocalDateTime: string;

    public constructor(private operationDto: OperationDto) {
        this.id = operationDto.operationId;
        this.arn = operationDto.arn;
        this.authorizationCode = operationDto.authorizationCode;
        this.dpan = operationDto.dpan;
        this.maskedPan = operationDto.maskedPan;
        this.paymentSystem = operationDto.paymentSystem;
        this.rrn = operationDto.rrn;
        this.transactionAmountCurrency = operationDto.transactionAmount.currency;
        this.transactionAmountValue = operationDto.transactionAmount.currency;
        this.transactionLifePhase = operationDto.transactionLifePhase;
        this.transactionLocalDateTime = operationDto.transactionLocalDateTime;
    }
}
