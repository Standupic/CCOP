import type { ComponentType } from 'react';
import React, { StrictMode } from 'react';

export const withStrictMode = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function ThemeProvider(props) {
        return (
            <StrictMode>
                <WrappedComponent {...props} />
            </StrictMode>
        );
    };
