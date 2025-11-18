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

export const mockStartTaskData: TaskDto = {
    id: '100',
    status: TaskStatus.PROCESS,
};
