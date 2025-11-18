export interface TaskDto {
    id: string;
    status: TaskStatus;
}

export enum TaskStatus {
    PROCESS = 'PROCESS',
    COMPLETED = 'COMPLETED',
}
