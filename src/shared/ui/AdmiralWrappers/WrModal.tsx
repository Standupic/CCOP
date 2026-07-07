import type { ModalProps } from '@admiral-ds/react-ui';
import { Modal } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';

export const WrModal = React.forwardRef((props: Readonly<ModalProps>, ref: Ref<HTMLDivElement> | undefined) => {
    return <Modal ref={ref} {...props} style={{ ...props.style, overflow: 'auto' }} />;
});
