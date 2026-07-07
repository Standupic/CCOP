// Файл для временных энамов которых еще нет в спеке

export const LimitSourceEnum = {
    default: 'ОБЩЕБАНКОВСКИЙ',
    not_default: 'ИНДИВИДУАЛЬНЫЙ',
} as const;

export const LimitTypeEnum = {
    CASH: 'CASH',
    CASH_ATM_POS: 'CASH_ATM_POS',
    CASH_POS_VTB: 'CASH_POS_VTB',
    RETAIL_POS: 'RETAIL_POS',
    RETAIL_ECOM: 'RETAIL_ECOM',
    RETAIL_ECOM_QRC: 'RETAIL_ECOM_QRC',
    PAYMENT: 'PAYMENT',
    PAYMENT_CREDIT: 'PAYMENT_CREDIT',
    DEPOSIT: 'DEPOSIT',
    DEPOSIT_POS: 'DEPOSIT_POS',
    DEPOSIT_POS_VTB: 'DEPOSIT_POS_VTB',
    REVERSE: 'REVERSE',
    CONTRACT_INFO: 'CONTRACT_INFO',
    PIN_CHANGE: 'PIN_CHANGE',
    CHECK_TOKEN: 'CHECK_TOKEN',
    MINI_STATEMENT: 'MINI_STATEMENT',
    RETURN: 'RETURN',
    RETAIL: 'RETAIL',
    ALL: 'ALL',
    SUSPICIOUS_MCC: 'SUSPICIOUS_MCC',
    CASH_WITHDRAWAL_BY_CARD: 'CASH_WITHDRAWAL_BY_CARD',
    ADJUSTMENT: 'ADJUSTMENT',
} as const;
