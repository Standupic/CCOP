import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { ComponentType } from 'react';
import React, { useEffect } from 'react';

import { useGetTask } from '~/shared/api/useGetTask';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';

export const withTasks = (
    WrappedComponent: ComponentType<ErmoFederatedMenuHandlerProps>
): ComponentType<ErmoFederatedMenuHandlerProps> =>
    function TasksProviderHOC(props) {
        const {
            data: taskData,
            isError: isGetTaskError,
            isLoading: isGetTaskLoading,
            error: getTaskError,
        } = useGetTask();

        const taskId = new URLSearchParams(window.location.search).get('task-id');

        const startTask = () => {
            if (taskData && taskData.id) {
                try {
                    props.startTask(Number(taskData?.id));
                } catch (e) {
                    console.error(`Ошибка во время перевода задания в работу: ${e}`);
                }
            }
        };

        useEffect(() => {
            if (!taskId) {
                startTask();
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [taskData]);

        if (isGetTaskLoading) {
            return <LoadingScreen />;
        }

        // eslint-disable-next-line sonarjs/no-redundant-boolean, no-constant-condition
        if (isGetTaskError && false) {
            return <ErrorScreen errorMessage={`${getTaskError}\n\nПопробуйте обновить страницу.`} />;
        }
        return <WrappedComponent {...props} />;
    };
