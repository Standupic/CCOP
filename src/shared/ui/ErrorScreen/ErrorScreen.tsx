import React from 'react';

import { WrNotificationItem } from '../AdmiralWrappers';
import * as Styles from './ErrorScreen.styles';

interface ErrorScreenProps {
    errorMessage?: string;
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({ errorMessage, children }) => {
    return (
        <Styles.Box>
            <WrNotificationItem
                title='Ошибка'
                body={errorMessage || 'Что-то пошло не так'}
                status='error'
            ></WrNotificationItem>
            {children}
        </Styles.Box>
    );
};
