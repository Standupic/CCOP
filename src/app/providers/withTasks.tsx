import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { ComponentType } from 'react';
import React from 'react';

import { useGetTask } from '~/shared/api/useGetTask';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';

export const withTasks = (
    WrappedComponent: ComponentType<ErmoFederatedMenuHandlerProps>
): ComponentType<ErmoFederatedMenuHandlerProps> =>
    function TasksProviderHOC(props) {
        const { isLoading: isGetTaskLoading, isError, error } = useGetTask('Provider');

        if (isGetTaskLoading) {
            return <LoadingScreen />;
        }

        if (isError) {
            return <ErrorScreen errorMessage={`${error}`} />;
        }

        return <WrappedComponent {...props} />;
    };
