import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import { useNotifications } from '@vtb-ermo/notifications';
import type { FC } from 'react';
import React from 'react';
import { useSearchParams } from 'react-router-dom';

import useCompleteTask from '~/shared/api/useCompleteTask';
import { useGetTask } from '~/shared/api/useGetTask';

import { WrButton, WrT } from '../AdmiralWrappers';
import * as Styles from './MainLayout.styles';

export const MainLayout: FC<ErmoFederatedMenuHandlerProps> = ({ ...props }) => {
    const { mutate } = useCompleteTask(() => props.navigateToScreen('UPZP::UPZP::TaskQueue::taskQueue'));
    const { publish } = useNotifications();
    const [searchParams] = useSearchParams();

    const taskId = searchParams.get('task-id');
    const { data: taskData } = useGetTask('MainLayout');

    const completeTaskHandler = () => {
        if (taskId) {
            mutate(taskId);
        } else if (taskData && taskData.id) {
            mutate(taskData?.id);
        } else {
            publish({
                id: `taskCompletionError ${crypto.randomUUID()}`,
                message: `Некорректный айди задачи:  ${taskData?.id}`,
                type: 'DANGER',
            });
        }
    };
    return (
        <Styles.Container>
            <Styles.UpperHeader>
                <WrT font='Header/H6'>Администрирование карточных операций ЮЛ</WrT>
                <WrButton dimension='s' appearance='secondary' onClick={completeTaskHandler}>
                    Завершить задание
                </WrButton>
            </Styles.UpperHeader>
            <Styles.Content>{props.children}</Styles.Content>
        </Styles.Container>
    );
};
