import { SystemArrowLeftOutline } from '@admiral-ds/icons';
import React from 'react';
import styled from 'styled-components';

import { WrLink } from '~/shared/ui/AdmiralWrappers';

interface LinkBackProps {
    text: string;
}

const Divider = styled.div`
    width: 10px;
    height: 12px;
`;

export const LinkBack = ({ text }: LinkBackProps): JSX.Element => {
    return (
        <WrLink
            appearance='primary'
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                window.history.back();
            }}
        >
            <SystemArrowLeftOutline width={24} />
            <Divider />
            {text}
        </WrLink>
    );
};
