import type { PaginationDto, SortingDto } from './Common.types';

export enum LimitLevelEnum {
    CARD = 'CARD',
    GROUP = 'GROUP',
    PRODUCT_INSTANCE = 'PRODUCT_INSTANCE',
    HOLDER = 'HOLDER',
    CLIENT = 'CLIENT',
    REPRESENTATIVE = 'REPRESENTATIVE',
}

// Тип для LimitSearchQueryDto
export interface LimitSearchQueryDto {
    filter: LimitFilterDto;
    sort?: SortingDto[];
    pagination?: PaginationDto;
}

// Тип для LimitFilterDto
export interface LimitFilterDto {
    clientId?: string;
    productInstanceId?: string;
    groupCode?: string;
    holderId?: string;
    representativeId?: string;
    cardId: string;
    statuses?: LimitStatusEnum[];
    periodTypes?: LimitPeriodTypeEnum[];
    levels?: LimitLevelEnum[];
    sourcesInfo?: string[];
    operationSelectionCodes?: string[];
}

// Тип для LimitSearchResultDto
export interface LimitSearchResultDto {
    items: LimitItemDto[];
    sort?: SortingDto[];
    pagination?: PaginationDto;
}

// Тип для LimitItemDto
export interface LimitItemDto {
    limitId: string;
    operationSelectionCode?: string;
    operationSelection?: LimitOperationSelectionDto;
    periodType: LimitPeriodTypeEnum;
    periodLen?: number;
    status: LimitStatusEnum;
    sum?: number;
    count?: number;
    sourceInfo: string;
    limitUtilization: LimitUtilizationDto;
    currency?: string;
}

// Тип для LimitDetailDto
export interface LimitDetailDto {
    limitId?: string; // Условно необязательным, так как переиспользуется в эндпоинте добавления лимита
    clientId?: string;
    productInstanceId?: string;
    groupCode?: string;
    holderId?: string;
    representativeId?: string;
    cardId?: string;
    operationSelectionCode?: string;
    operationSelection?: LimitOperationSelectionDto;
    periodType: LimitPeriodTypeEnum;
    periodLen?: number;
    status: LimitStatusEnum;
    sum?: number;
    count?: number;
    sourceInfo: string;
    limitUtilization: LimitUtilizationDto;
    currency?: string;
    dateModify: string;
    reverseType?: LimitReverseTypeEnum;
    limitTypeCode?: string;
    limitPriorityInType?: number;
    comment?: string;
}

// Тип для LimitStatusEnum
export enum LimitStatusEnum {
    ACTIVE = 'ACTIVE',
    NOT_ACTIVE = 'NOT_ACTIVE',
    DELETED = 'DELETED',
}

// Тип для LimitReverseTypeEnum
export enum LimitReverseTypeEnum {
    NO_RESTORE = 'NO_RESTORE',
    SUM_RESTORE = 'SUM_RESTORE',
    SUM_RESTORE_COUNT_RESTORE = 'SUM_RESTORE_COUNT_RESTORE',
    SUM_RESTORE_COUNT_INCREASE = 'SUM_RESTORE_COUNT_INCREASE',
}

// Тип для LimitPeriodTypeEnum
export enum LimitPeriodTypeEnum {
    DAY = 'DAY',
    WEEK = 'WEEK',
    MONTH = 'MONTH',
    YEAR = 'YEAR',
    SINGLE = 'SINGLE',
    SLIDING_DAYS = 'SLIDING_DAYS',
    SLIDING_HOURS = 'SLIDING_HOURS',
    SLIDING_MINUTES = 'SLIDING_MINUTES',
    FOREVER = 'FOREVER',
}

// Тип для LimitUtilizationDto
export interface LimitUtilizationDto {
    utilizationSum: number;
    utilizationCount: number;
    dateModify: string;
}

// Тип для LimitOperationSelectionDto
export interface LimitOperationSelectionDto {
    operationKind?: string[];
    terminalType?: string[];
    cardEntryMode?: string[];
    authenticationMode?: string[];
    acquier?: string[];
    mcc?: string[];
    area?: string[];
    currency?: string[];
}
