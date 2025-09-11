import type { ComponentType } from 'react';
import React from 'react';
import styled from 'styled-components';

const VirtualizedStyles = styled.div`
    flex: 1;
    display: flex;

    & .ReactVirtualized__Grid:focus-visible {
        outline: none; // disable ugly focus outline
    }
`;
export const withVirtualizedStyles = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function VirtualizedStylesProvider(props) {
        return (
            <VirtualizedStyles>
                <WrappedComponent {...props} />
            </VirtualizedStyles>
        );
    };
