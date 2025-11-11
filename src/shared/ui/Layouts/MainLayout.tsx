import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { FC } from 'react';
import React from 'react';

import { getStand } from '~/shared/api/urls';

import { WrButton, WrT } from '../AdmiralWrappers';
import * as Styles from './MainLayout.styles';

export const MainLayout: FC<ErmoFederatedMenuHandlerProps> = ({ ...props }) => {
    console.log(props);
    return (
        <Styles.Container>
            {getStand() !== 'dev' ? (
                <Styles.UpperHeader>
                    <WrT font='Header/H6'>Администрирование карточных операций ЮЛ</WrT>
                    <WrButton
                        dimension='s'
                        appearance='secondary'
                        onClick={() => props.navigateToScreen('UPZP::UPZP::TaskQueue::taskQueue')}
                    >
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
