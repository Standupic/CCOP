import type { PaginationDto, SortingDto } from './Common.types';

// Тип для CardSearchQueryDto
export interface CardSearchQueryDto {
    filter: CardFilterDto;
    sort?: SortingDto[];
    pagination: PaginationDto;
}

// Тип для CardFilterDto
export interface CardFilterDto {
    pan?: string;
    dpan?: string;
    maskedPan?: string;
}

// Тип для CardSearchResultDto
export interface CardSearchResultDto {
    items: CardItemDto[];
    sort?: SortingDto[];
    pagination?: PaginationDto;
}

// Тип для CardItemDto
export interface CardItemDto {
    maskedPan: string;
    dpan: string;
    status: CardStatusEnum;
    gbl: string;
    accountNumber?: string;
    productCode: string;
    clientId: string;
    productInstanceId?: string;
    cardId: string;
    client: CardClientDto;
}

// Тип для CardDetailDto
export interface CardDetailDto {
    maskedPan: string;
    dpan: string;
    cardId: string;
    paymentSystem: PaymentSystemEnum;
    expiryDate: string;
    status: CardStatusEnum;
    openingDate?: string;
    closingDate?: string;
    plastics?: CardPlasticDto[];
    phone3DS?: string;
    officeService?: OfficeDto;
    holder?: CardHolderDto;
    client?: CardClientDto;
    groupCode?: string;
    gbl: string;
    productCode: string;
    activationType: ActivationTypeEnum;
    productInstance?: CardProductInstanceDto;
    representativeId?: string;
}

// Тип для CardPlasticDto
export interface CardPlasticDto {
    plasticType: PlasticTypeEnum;
    officeDelivery?: OfficeDto;
    statusLogistic?: string;
    embossingLane1?: string;
    embossingLane2?: string;
    embossingLane3?: string;
}

// Тип для OfficeDto
export interface OfficeDto {
    name?: string;
    fullName?: string;
}

// Тип для CardHolderDto
export interface CardHolderDto {
    holderId: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    birthDateTime?: string;
    documents?: CardHolderDocumentDto[];
}

// Тип для CardHolderDocumentDto
export interface CardHolderDocumentDto {
    expirationDate?: string;
    issueCode?: string;
    issueDate: string;
    issueName: string;
    number: string;
    series: string;
    typeCode: string;
    trustFlag: boolean;
}

// Тип для CardClientDto
export interface CardClientDto {
    clientId?: string;
    name: string;
    fullName: string;
    tin: string;
}

// Тип для CardProductInstanceDto
export interface CardProductInstanceDto {
    productInstanceId: string;
    accounts?: AccountDto[];
}

// Тип для AccountDto
export interface AccountDto {
    accountNumber: string;
    accountStatus?: string;
    isoCurrencyCode: string;
    contractNumber?: string;
}

// Тип для PlasticTypeEnum
export enum PlasticTypeEnum {
    CARD = 'CARD',
    STICKER = 'STICKER',
    VIRTUAL = 'VIRTUAL',
}

// Тип для PaymentSystemEnum
export enum PaymentSystemEnum {
    MIR = 'MIR',
    VISA = 'VISA',
    MASTER_CARD = 'MASTER_CARD',
}

// Тип для CardStatusEnum
export enum CardStatusEnum {
    NEW = 'NEW',
    LOCKED = 'LOCKED',
    ACTIVE = 'ACTIVE',
    DEACTIVATED = 'DEACTIVATED',
    BLOCKED = 'BLOCKED',
    LOST = 'LOST',
    STOLEN = 'STOLEN',
    DAMAGED = 'DAMAGED',
    COMPROMISED = 'COMPROMISED',
    CLOSED = 'CLOSED',
}

// Тип для ActivationTypeEnum
export enum ActivationTypeEnum {
    IMMEDIATELY = 'IMMEDIATELY',
    BY_ACTION = 'BY_ACTION',
    BY_REQUEST = 'BY_REQUEST',
    BY_ACTION_OR_REQUEST = 'BY_ACTION_OR_REQUEST',
}
