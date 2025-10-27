import { ModalTitle } from '@admiral-ds/react-ui';
import type { HTMLAttributes } from 'react';
import React from 'react';

export const WrModalTitle = React.forwardRef((props: Readonly<HTMLAttributes<HTMLHeadingElement>>) => {
    return <ModalTitle {...props} />;
});
