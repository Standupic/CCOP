import type { HTMLAttributes } from 'react';
import React from 'react';
import type { LinkProps } from 'react-router-dom';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

interface WrLinkProps extends LinkProps, HTMLAttributes<HTMLAnchorElement> {
    children: React.ReactNode;
}

const Content = styled.div`
    display: flex;
    flex-direction: row;
    color: ${(p) => p.theme.color['Primary/Primary 60 Main']};
    gap: 10px;
`;

export const WrLink = ({ children, ...props }: WrLinkProps): JSX.Element => {
    return (
        <Link style={{ textDecoration: 'none' }} {...props}>
            <Content>{children}</Content>
        </Link>
    );
};
