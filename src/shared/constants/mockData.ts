import type { CardItemDto, CardSearchResultDto } from '../types/CardsApi.types';
import { CardStatusEnum } from '../types/CardsApi.types';
import type { PaginationDto, SortingDto } from '../types/Common.types';
import { SortDirectionEnum } from '../types/Common.types';
import type { TaskDto } from '../types/TasksApi.types';
import { TaskStatus } from '../types/TasksApi.types';

export const mockLimitsData = [
    {
        id: '0001',
        limitId: '123456789123',
        limitType: 'Снятие средств с карты',
        calcPeriod: 'Месяц',
        duration: '12',
        limitSum: '10 000 000 руб.',
        amountSpent: '5 000 000 руб.',
        dataSource: 'Общебанковский',
        status: 'Активный',
        action: '...',
    },
    {
        id: '0002',
        limitId: '123456789123',
        limitType: 'Снятие средств с карты',
        calcPeriod: 'Месяц',
        duration: '12',
        limitSum: '10 000 000 руб.',
        amountSpent: '5 000 000 руб.',
        dataSource: 'Общебанковский',
        status: 'Активный',
        action: '...',
    },
];

export const mockTaskDto: TaskDto = {
    id: '100',
    status: TaskStatus.PROCESS,
};

const mockPaginationDto: PaginationDto = {
    pageNumber: 1,
    pageSize: 10,
    totalItems: 50,
    totalPages: 5,
};

const mockSortingDto: SortingDto = {
    sortBy: 'name',
    sortDirection: SortDirectionEnum.ASC,
};

const mockCardItemDto: CardItemDto = {
    maskedPan: '**** **** **** 1234',
    dpan: '1234567890123456',
    status: CardStatusEnum.ACTIVE,
    gbl: 'GBL123456789',
    accountNumber: 'ACC123456789',
    productCode: 'PROD123',
    clientId: 'CLI123456789',
    productInstanceId: 'INST123456789',
    cardId: 'CARD123456789',
    client: {
        clientId: 'CLI123456789',
        name: 'Иванов Иван',
        fullName: 'Иванов Иван Петрович',
        tin: '1234567890',
    },
};

const mockCardItemsDto: CardItemDto[] = [
    {
        maskedPan: '**** **** **** 1234',
        dpan: '1234567890123456',
        status: CardStatusEnum.ACTIVE,
        gbl: 'GBL123456789',
        accountNumber: 'ACC123456789',
        productCode: 'PROD123',
        clientId: 'CLI123456789',
        productInstanceId: 'INST123456789',
        cardId: 'CARD123456789',
        client: {
            clientId: 'CLI123456789',
            name: 'Иванов Иван',
            fullName: 'Иванов Иван Петрович',
            tin: '1234567890',
        },
    },
    {
        maskedPan: '**** **** **** 5678',
        dpan: '9876543210987654',
        status: CardStatusEnum.LOCKED,
        gbl: 'GBL987654321',
        accountNumber: 'ACC987654321',
        productCode: 'PROD456',
        clientId: 'CLI987654321',
        productInstanceId: 'INST987654321',
        cardId: 'CARD987654321',
        client: {
            clientId: 'CLI987654321',
            name: 'Петров Петр',
            fullName: 'Петров Петр Сергеевич',
            tin: '0987654321',
        },
    },
    {
        maskedPan: '**** **** **** 9012',
        dpan: '1357924680135792',
        status: CardStatusEnum.BLOCKED,
        gbl: 'GBL135792468',
        accountNumber: 'ACC135792468',
        productCode: 'PROD789',
        clientId: 'CLI135792468',
        productInstanceId: 'INST135792468',
        cardId: 'CARD135792468',
        client: {
            clientId: 'CLI135792468',
            name: 'Сидоров Сидр',
            fullName: 'Сидоров Сидр Николаевич',
            tin: '3579246801',
        },
    },
    {
        maskedPan: '**** **** **** 3456',
        dpan: '2468135790246813',
        status: CardStatusEnum.CLOSED,
        gbl: 'GBL24681357',
        accountNumber: 'ACC24681357',
        productCode: 'PROD012',
        clientId: 'CLI24681357',
        productInstanceId: 'INST24681357',
        cardId: 'CARD24681357',
        client: {
            clientId: 'CLI24681357',
            name: 'Кузнецов Константин',
            fullName: 'Кузнецов Константин Александрович',
            tin: '4681357902',
        },
    },
];

export const mockCardSearchResultDto: CardSearchResultDto = {
    items: [mockCardItemDto],
    pagination: mockPaginationDto,
    sort: [mockSortingDto],
};

export const mockCardSearchResultsDto: CardSearchResultDto = {
    items: mockCardItemsDto,
    pagination: mockPaginationDto,
    sort: [mockSortingDto],
};
