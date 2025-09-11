import type { LinkComponentProps, LinkComponentType } from '@admiral-ds/react-ui';
import { Link } from '@admiral-ds/react-ui';
import React from 'react';

interface WrLinkProps extends LinkComponentProps {
    children: React.ReactNode;
}

export const WrLink: LinkComponentType = (props: WrLinkProps) => {
    return <Link {...props} />;
};
