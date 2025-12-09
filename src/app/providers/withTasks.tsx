import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { ComponentType } from 'react';
import React from 'react';

import { useGetTask } from '~/shared/api/useGetTask';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';

export const withTasks = (
    WrappedComponent: ComponentType<ErmoFederatedMenuHandlerProps>
): ComponentType<ErmoFederatedMenuHandlerProps> =>
    function TasksProviderHOC(props) {
        const { isLoading: isGetTaskLoading } = useGetTask();

        if (isGetTaskLoading) {
            return <LoadingScreen />;
        }

        return <WrappedComponent {...props} />;
    };
