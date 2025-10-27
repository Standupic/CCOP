import { ModalButtonPanel } from '@admiral-ds/react-ui';
import React from 'react';

export const WrModalButtonPanel = React.forwardRef((props: Readonly<{ children: React.ReactNode }>) => {
    return <ModalButtonPanel {...props} />;
});
