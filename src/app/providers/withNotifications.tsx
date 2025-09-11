import { Notifications, NotificationsProvider } from '@vtb-ermo/notifications';
import type { ComponentType } from 'react';
import React from 'react';

export const withNotifications = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function NotificationsProviderHOC(props) {
        return (
            <NotificationsProvider>
                <WrappedComponent {...props} />
                <Notifications />
            </NotificationsProvider>
        );
    };
