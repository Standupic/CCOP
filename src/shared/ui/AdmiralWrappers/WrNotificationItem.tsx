import type { NotificationItemProps } from '@admiral-ds/react-ui';
import { NotificationItem, NotificationItemContent, NotificationItemTitle } from '@admiral-ds/react-ui';
import React from 'react';

interface WrNotificationItemProps extends NotificationItemProps {
    title?: string;
    body?: string;
}

export const WrNotificationItem: React.FC<WrNotificationItemProps> = ({ children, title, body, ...props }) => {
    return (
        <NotificationItem {...props}>
            <NotificationItemTitle>{title}</NotificationItemTitle>
            <NotificationItemContent>{body}</NotificationItemContent>
            {children}
        </NotificationItem>
    );
};
