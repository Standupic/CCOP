import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import type { ComponentType } from 'react';
import React, { useMemo } from 'react';

import { getStand } from '~/shared/api/urls';

const queryClient = new QueryClient();

export const withQuery = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function QueryProviderHOC(props) {
        const [showDevtools, setShowDevtools] = React.useState(false);

        React.useEffect(() => {
            // @ts-expect-error ts-error toggleDevtools func
            // eslint-disable-next-line sonarjs/no-nested-functions
            window.toggleDevtools = () => setShowDevtools((old) => !old);
            return () => {
                // @ts-expect-error ts-error toggleDevtools func
                delete window.toggleDevtools;
            };
        }, []);
        const stand = getStand();
        const isDevtoolsShouldMount = useMemo(() => {
            return stand !== 'prod' && showDevtools;
        }, [showDevtools, stand]);
        return (
            <QueryClientProvider client={queryClient}>
                <WrappedComponent {...props} />
                {isDevtoolsShouldMount && <ReactQueryDevtools initialIsOpen={false} />}
            </QueryClientProvider>
        );
    };
