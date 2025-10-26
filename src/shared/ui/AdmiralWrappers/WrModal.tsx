import type { ModalProps } from '@admiral-ds/react-ui';
import { Modal } from '@admiral-ds/react-ui';
import React from 'react';

export const WrModal = React.forwardRef((props: Readonly<ModalProps>) => {
    return <Modal {...props} />;
});
