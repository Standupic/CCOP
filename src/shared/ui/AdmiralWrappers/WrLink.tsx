import type { HTMLAttributes } from 'react';
import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

interface WrLinkProps extends HTMLAttributes<HTMLAnchorElement> {
    children: React.ReactNode;
    href: string;
}

const Content = styled.div`
    display: flex;
    flex-direction: row;
    color: ${(p) => p.theme.color['Primary/Primary 60 Main']};
    gap: 10px;
`;

export const WrLink = ({ children, href, ...props }: WrLinkProps): JSX.Element => {
    return (
        <Link style={{ textDecoration: 'none' }} to={href} {...props}>
            <Content>{children}</Content>
        </Link>
    );
};
