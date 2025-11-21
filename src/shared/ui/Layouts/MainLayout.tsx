import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import { useNotifications } from '@vtb-ermo/notifications';
import type { FC } from 'react';
import React from 'react';

import { getStand } from '~/shared/api/urls';
import useCompleteTask from '~/shared/api/useCompleteTask';
import { useGetTask } from '~/shared/api/useGetTask';

import { WrButton, WrT } from '../AdmiralWrappers';
import * as Styles from './MainLayout.styles';

export const MainLayout: FC<ErmoFederatedMenuHandlerProps> = ({ ...props }) => {
    const { data } = useGetTask();
    const { mutate } = useCompleteTask();
    const { publish } = useNotifications();

    const completeTaskHandler = () => {
        if (data && data.id) {
            mutate(data?.id);
            props.navigateToScreen('UPZP::UPZP::TaskQueue::taskQueue');
        } else {
            publish({ id: 'taskCompletionError', message: `Не корректный айди задачи:  ${data?.id}`, type: 'DANGER' });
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
