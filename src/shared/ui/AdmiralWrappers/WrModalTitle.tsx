import { ModalTitle } from '@admiral-ds/react-ui';
import type { HTMLAttributes } from 'react';
import React from 'react';

export const WrModalTitle = (props: Readonly<HTMLAttributes<HTMLHeadingElement>>): JSX.Element => {
    return <ModalTitle {...props} />;
};
