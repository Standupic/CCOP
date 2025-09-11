type SortType = Array<{
    /**
     * Название атрибута, по которому производится сортировка
     */
    sortBy: string;
    /**
     * Направление сортировки
     */
    sortDirection: 'ASC' | 'DESC';
}>;

interface PaginationTypeRes {
    /**
     * Текущий номер страницы
     */
    pageNumber: number;
    /**
     * Количество элементов, выводимых на странице
     */
    pageSize: number;
    /**
     * Общее количество элементов (передается только в ответе от сервиса)
     */
    totalItems?: number;
    /**
     * Общее количество страниц (передается только в ответе от сервиса)
     */
    totalPages?: number;
}

type PaginationTypeReq = Omit<PaginationTypeRes, 'totalItems | totalPages'>;

export interface CardsSearchReq {
    filter: {
        /**
         * Полный номер карты
         */
        pan?: string;
        /**
         * Токенизированный номер карты
         */
        dpan?: string;
    };
    /**
     * Правила сортировки
     */
    sort?: SortType;
    pagination?: PaginationTypeReq;
}

export interface CardItems {
    /**
     * Полный номер карты
     */
    pan?: string;
    /**
     * Токенизированный номер карты
     */
    dpan?: string;
    /**
     * Статус карты
     */
    status:
        | 'NEW'
        | 'LOCKED'
        | 'ACTIVE'
        | 'DEACTIVATED'
        | 'BLOCKED'
        | 'LOST'
        | 'STOLEN'
        | 'DAMAGED'
        | 'COMPROMISED'
        | 'CLOSED';
    /**
     * Глобальная бизнес-линия - SMB, CIB
     */
    gbl: string;
    /**
     * Номер счета
     */
    accountNumber?: string;
    /**
     * Код продукта
     */
    productCode: string;
    /**
     * Идентификатор клиента (MDM)
     */
    clientId: string;
    /**
     * Идентификатор продукта
     */
    productInstanceId?: string;
    /**
     * Идентификатор карты
     */
    cardId?: string;
}

export interface CardsSearchRes {
    items: CardItems[];
    sort?: SortType;
    pagination?: PaginationTypeRes;
}

export interface CardDetailRes {
    pan?: string;
    dpan?: string;
    cardId?: string;
    paymentSystem: 'MIR' | 'VISA' | 'MASTER_CARD';
    expiryDate: string;
    status:
        | 'NEW'
        | 'LOCKED'
        | 'ACTIVE'
        | 'DEACTIVATED'
        | 'BLOCKED'
        | 'LOST'
        | 'STOLEN'
        | 'DAMAGED'
        | 'COMPROMISED'
        | 'CLOSED';
    openingDate?: string;
    closingDate?: string;
    plastics?: Array<{
        plasticType: 'CARD' | 'STICKER' | 'VIRTUAL';
        officeDelivery?: {
            name?: string;
            fullName?: string;
        };
        statusLogistic?: 'NEW' | 'MANUFACTURING' | 'TRANSFERRING' | 'DELIVERED' | 'ISSUED' | 'NOT_RECEIVED' | 'EXPIRED';
        embossingLane1?: string;
        embossingLane2?: string;
        embossingLane3?: string;
    }>;
    phone3DS: string;
    officeService: {
        name?: string;
        fullName?: string;
    };
    holder?: {
        holderId: string;
        firstName: string;
        middleName?: string;
        lastName: string;
        birthDateTime?: string;
        documents?: Array<{
            expirationDate?: string;
            issueCode?: string;
            issueDate: string;
            issueName: string;
            number: string;
            series: string;
            typeCode?: string;
            trustFlag?: boolean;
        }>;
    };
    client?: {
        clientId?: string;
        name: string;
        fullName: string;
        tin: string;
    };
    groupCode?: string;
    gbl: string;
    productCode: string;
    activationType: 'IMMEDIATELY' | 'BY_ACTION' | 'BY_REQUEST' | 'BY_ACTION_OR_REQUEST';
    productInstance?: {
        productInstanceId?: string;
        accounts?: Array<{
            accountNumber: string;
            isoCurrencyCode: string;
        }>;
    };
}
