import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { FC } from 'react';
import React from 'react';

import { getStand } from '~/shared/api/urls';

import { WrButton } from '../AdmiralWrappers';
import * as Styles from './MainLayout.styles';

export const MainLayout: FC<ErmoFederatedMenuHandlerProps> = ({ ...props }) => {
    console.log(props);
    return (
        <Styles.Container>
            {getStand() !== 'dev' ? (
                <Styles.UpperHeader>
                    <div>Администрирование карточных операций ЮЛ</div>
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

            {props.children}
        </Styles.Container>
    );
};
