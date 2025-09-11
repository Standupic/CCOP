import { SystemArrowLeftOutline } from '@admiral-ds/icons';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { ROUTES } from 'src/shared/constants/routes';
import styled from 'styled-components';

import { WrLink } from '~/shared/ui/AdmiralWrappers';

interface LinkBackProps {
    text: string;
    url: ROUTES;
}

const Divider = styled.div`
    width: 10px;
    height: 12px;
`;

export const LinkBack = ({ text, url }: LinkBackProps): JSX.Element => {
    const navigate = useNavigate();
    return (
        <WrLink
            appearance='primary'
            href={url}
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                navigate(url);
            }}
        >
            <SystemArrowLeftOutline width={24} />
            <Divider />
            {text}
        </WrLink>
    );
};
