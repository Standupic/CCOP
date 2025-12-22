import type { OperationItemDto } from '../model';

export interface IOperation {
    id: string;
    dpan?: string;
    maskedPan?: string;
    transactionLifePhase?: string;
    transactionLocalDateTime?: string;
    rrn?: string;
    authorizationCode?: string;
    arn?: string;
    paymentSystem?: string;
    transactionAmountValue?: string;
    transactionAmountCurrency?: string;
}

export class Operation implements IOperation {
    id: string;
    arn?: string;
    authorizationCode?: string;
    dpan?: string;
    maskedPan?: string;
    paymentSystem?: string;
    rrn?: string;
    transactionAmountCurrency?: string;
    transactionAmountValue?: string;
    transactionLifePhase?: string;
    transactionLocalDateTime?: string;

    public constructor(private operationDto: OperationItemDto) {
        this.id = operationDto.operationId;
        this.arn = operationDto.arn;
        this.authorizationCode = operationDto.authorizationCode;
        this.dpan = operationDto.dpan;
        this.maskedPan = operationDto.maskedPan;
        this.paymentSystem = operationDto.paymentSystem;
        this.rrn = operationDto.rrn;
        this.transactionAmountCurrency = operationDto.transactionAmount?.currency;
        this.transactionAmountValue = operationDto.transactionAmount?.value;
        this.transactionLifePhase = operationDto.transactionLifePhase;
        this.transactionLocalDateTime = operationDto.transactionLocalDateTime;
    }
}
