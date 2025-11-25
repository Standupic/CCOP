import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import { useNotifications } from '@vtb-ermo/notifications';
import type { FC } from 'react';
import React from 'react';
import { useSearchParams } from 'react-router-dom';

import { getStand } from '~/shared/api/urls';
import useCompleteTask from '~/shared/api/useCompleteTask';
import { useGetTask } from '~/shared/api/useGetTask';
import { useRoles } from '~/shared/api/useRoles';

import { WrButton, WrT } from '../AdmiralWrappers';
import { ErrorScreen } from '../ErrorScreen';
import { LoadingScreen } from '../LoadingScreen/LoadingScreen';
import * as Styles from './MainLayout.styles';

export const MainLayout: FC<ErmoFederatedMenuHandlerProps> = ({ ...props }) => {
    const { mutate } = useCompleteTask();
    const { publish } = useNotifications();
    const [searchParams] = useSearchParams();

    const taskId = searchParams.get('task-id');

    const { isError: isGetRolesError, isLoading: isGetRolesLoading, error: getRolesError } = useRoles();
    const { data: taskData, isError: isGetTaskError, isLoading: isGetTaskLoading, error: getTaskError } = useGetTask();

    if (isGetRolesLoading || isGetTaskLoading) {
        return <LoadingScreen />;
    }

    // eslint-disable-next-line sonarjs/no-redundant-boolean
    if (isGetRolesError || (isGetTaskError && false)) {
        return <ErrorScreen errorMessage={`${getRolesError || getTaskError}\n\nПопробуйте обновить страницу.`} />;
    }

    const completeTaskHandler = () => {
        if (taskId) {
            mutate(taskId);
            props.navigateToScreen('UPZP::UPZP::TaskQueue::taskQueue');
        }
        if (taskData && taskData.id) {
            mutate(taskData?.id);
            props.navigateToScreen('UPZP::UPZP::TaskQueue::taskQueue');
        } else {
            publish({
                id: 'taskCompletionError',
                message: `Некорректный айди задачи:  ${taskData?.id}`,
                type: 'DANGER',
            });
        }
    };
    return (
        <Styles.Container>
            {getStand() !== 'dev' ? (
                <Styles.UpperHeader>
                    <WrT font='Header/H6'>Администрирование карточных операций ЮЛ</WrT>
                    <WrButton dimension='s' appearance='secondary' onClick={completeTaskHandler}>
                        Завершить задание
                    </WrButton>
                </Styles.UpperHeader>
            ) : (
                ''
            )}

            <Styles.Content>{props.children}</Styles.Content>
        </Styles.Container>
    );
};
