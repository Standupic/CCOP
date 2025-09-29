import type { NotificationItemProps } from '@admiral-ds/react-ui';
import { NotificationItem } from '@admiral-ds/react-ui';
import React from 'react';

export const WrNotificationItem: React.FC<NotificationItemProps> = ({ children, ...props }) => {
    return <NotificationItem {...props}>{children}</NotificationItem>;
};
