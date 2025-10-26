import { ModalContent } from '@admiral-ds/react-ui';
import type { ScrollContainerProps } from '@admiral-ds/react-ui/src/components/Scrollbar';
import React from 'react';

export const WrModalContent = React.forwardRef(
    (props: Readonly<ScrollContainerProps & { children: React.ReactNode }>) => {
        return <ModalContent {...props} />;
    }
);
