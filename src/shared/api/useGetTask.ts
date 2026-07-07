import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { TaskDto } from '../model';
import { useErmoStore } from '../store/useErmoStore';
import logger from '../utils/logger';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const useGetTask = (logInfo: string): UseQueryResult<TaskDto, unknown> => {
    const taskId = new URLSearchParams(window.location.search).get('task-id');
    const [ermoProps, getTaskEnabled, setGetTaskEnabled] = useErmoStore((state) => [
        state.ermoProps,
        state.getTaskEnabled,
        state.setGetTaskEnabled,
    ]);

    const query = useQuery({
        queryKey: [QUERY_KEYS.TASK],
        queryFn: async () => {
            logger.info(`GET TASK CALL\nSCREEN: ${logInfo}\nTASK_ID_PARAM: ${taskId}\nERMO_PROPS: `, ermoProps);

            const response = await apiClient.getTask();
            return response;
        },
        onSuccess: (data) => {
            setGetTaskEnabled(false);
            ermoProps?.startTask(Number(data.id));
        },
        enabled: taskId === null && getTaskEnabled,
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: Infinity,
        refetchOnMount: true,
    });

    return query;
};
