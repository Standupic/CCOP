import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { ComponentType } from 'react';
import React, { useEffect } from 'react';
import { useAppContext } from 'src/shared/hooks/useAppContext';

import { useGetTask } from '~/shared/api/useGetTask';
import { useRoles } from '~/shared/api/useRoles';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';

export const withTasks = (
    WrappedComponent: ComponentType<ErmoFederatedMenuHandlerProps>
): ComponentType<ErmoFederatedMenuHandlerProps> =>
    function QueryProviderHOC(props) {
        const { isError: isGetRolesError, isLoading: isGetRolesLoading, error: getRolesError } = useRoles();
        const {
            data: taskData,
            isError: isGetTaskError,
            isLoading: isGetTaskLoading,
            error: getTaskError,
        } = useGetTask();
        const { ermoActions } = useAppContext();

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
            ermoActions?.setProps(props);
            if (!taskId) {
                startTask();
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [taskData]);

        if (isGetRolesLoading || isGetTaskLoading) {
            return <LoadingScreen />;
        }

        // eslint-disable-next-line sonarjs/no-redundant-boolean
        if (isGetRolesError || (isGetTaskError && false)) {
            return <ErrorScreen errorMessage={`${getRolesError || getTaskError}\n\nПопробуйте обновить страницу.`} />;
        }
        return <WrappedComponent {...props} />;
    };
