import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import type { ComponentType } from 'react';
import React from 'react';

import { getStand } from '~/shared/api/urls';

const queryClient = new QueryClient();

export const withQuery = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function QueryProviderHOC(props) {
        const stand = getStand();
        return (
            <QueryClientProvider client={queryClient}>
                <WrappedComponent {...props} />
                {stand !== 'prod' && <ReactQueryDevtools initialIsOpen={false} />}
            </QueryClientProvider>
        );
    };
