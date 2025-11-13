import { SystemArrowLeftOutline } from '@admiral-ds/icons';
import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

interface LinkBackProps {
    text: string;
    href: string;
}

const Content = styled.div`
    display: flex;
    flex-direction: row;
    color: ${(p) => p.theme.color['Primary/Primary 60 Main']};
    gap: 10px;
    *[fill^='#'] {
        fill: ${(p) => p.theme.color['Primary/Primary 60 Main']};
    }
`;

export const LinkBack = ({ text, href }: LinkBackProps): JSX.Element => {
    return (
        <Link style={{ textDecoration: 'none' }} to={href}>
            <Content>
                <SystemArrowLeftOutline width={24} />
                {text}
            </Content>
        </Link>
    );
};
