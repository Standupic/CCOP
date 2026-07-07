import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { ComponentType } from 'react';
import React, { useEffect } from 'react';
import { useErmoStore } from 'src/shared/store/useErmoStore';

import { useRoles } from '~/shared/api/useRoles';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';

export const withRoles = (
    WrappedComponent: ComponentType<ErmoFederatedMenuHandlerProps>
): ComponentType<ErmoFederatedMenuHandlerProps> =>
    function RolesProviderHOC(props) {
        const { isError: isGetRolesError, isLoading: isGetRolesLoading, error: getRolesError } = useRoles();

        const setErmoProps = useErmoStore((state) => state.setProps);

        useEffect(() => {
            setErmoProps(props);

            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        if (isGetRolesLoading) {
            return <LoadingScreen />;
        }

        if (isGetRolesError) {
            return <ErrorScreen errorMessage={`Авторизация не пройдена.\n\n${getRolesError}`} />;
        }
        return <WrappedComponent {...props} />;
    };
