import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { TaskDto } from '../model';
import { useErmoStore } from '../store/useErmoStore';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const useGetTask = (logInfo: string): UseQueryResult<TaskDto, unknown> => {
    const taskId = new URLSearchParams(window.location.search).get('task-id');
    const ermoProps = useErmoStore((state) => state.ermoProps);

    const query = useQuery({
        queryKey: [QUERY_KEYS.TASK],
        queryFn: async () => {
            console.log(
                `GET TASK CALL\nDATE: ${new Date()}\nSCREEN: ${logInfo}\nTASK_ID: ${taskId}\nERMO_PROPS: `,
                ermoProps
            );
            const response = await apiClient.getTask();
            return response;
        },
        onSuccess: (data) => {
            ermoProps?.startTask(Number(data.id));
        },
        enabled: taskId === null,
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: 1000,
        refetchOnMount: true,
    });

    return query;
};
