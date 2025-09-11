// import { Process } from '@vtb-ermo/authorization';

interface Process {
    id: number;
    code: string;
    endlessAssignment: boolean;
    filteredTasksInPool: boolean;
    title: string;
    workDayControl: boolean;
}

export const PROCESS_LIST: Process[] = [
    {
        id: 1,
        code: 'process_1',
        endlessAssignment: false,
        filteredTasksInPool: false,
        title: 'ПО_1',
        workDayControl: false,
    },
    {
        id: 2,
        code: 'process_2',
        endlessAssignment: false,
        filteredTasksInPool: false,
        title: 'ПО_2',
        workDayControl: false,
    },
];
