import { SystemArrowLeftOutline } from '@admiral-ds/icons';
import React from 'react';
import styled from 'styled-components';

import { WrLink } from '~/shared/ui/AdmiralWrappers';

interface LinkBackProps {
    text: string;
    href?: string;
}

const Divider = styled.div`
    width: 10px;
    height: 12px;
`;

export const LinkBack = ({ text, href }: LinkBackProps): JSX.Element => {
    const conditionalProps = href
        ? { href: href }
        : {
              onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  window.history.back();
              },
          };
    return (
        <WrLink appearance='primary' {...conditionalProps}>
            <SystemArrowLeftOutline width={24} />
            <Divider />
            {text}
        </WrLink>
    );
};
