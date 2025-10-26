import { ModalContent } from '@admiral-ds/react-ui';
import type { ScrollContainerProps } from '@admiral-ds/react-ui/src/components/Scrollbar';
import React from 'react';
import styled from 'styled-components';

const StyledModalContent = styled(ModalContent)`
    & > div > *:not(:last-child) {
        margin-bottom: 16px;
    }
`;

export const WrModalContent = React.forwardRef(
    (props: Readonly<ScrollContainerProps & { children: React.ReactNode }>) => {
        return <StyledModalContent {...props} />;
    }
);
