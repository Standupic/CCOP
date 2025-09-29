import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ComponentType } from 'react';
import React from 'react';

const queryClient = new QueryClient();

export const withQuery = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function QueryProviderHOC(props) {
        return (
            <QueryClientProvider client={queryClient}>
                <WrappedComponent {...props} />
            </QueryClientProvider>
        );
    };
