import type { TOwnProps } from '@admiral-ds/react-ui';
import { T } from '@admiral-ds/react-ui';
import React from 'react';

interface WrTProps extends TOwnProps {
    children?: React.ReactNode;
}

export const WrT = (props: WrTProps): JSX.Element => {
    return <T {...props} />;
};
