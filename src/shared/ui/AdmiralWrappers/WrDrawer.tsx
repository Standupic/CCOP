import type { DrawerProps } from '@admiral-ds/react-ui';
import { Drawer, DrawerContent } from '@admiral-ds/react-ui';
import React from 'react';
import styled from 'styled-components';

import { WrT } from './WrT';

const StyledContent = styled.div`
    margin-left: 24px;
    max-width: 600px;
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

export const WrDrawer: React.FC<DrawerProps> = ({
    children,
    isOpen,
    onClose,
    title,
    position,
    backdrop,
    container,
    mobile,
    closeOnEscapeKeyDown,
    closeOnBackdropClick,
    ...props
}) => {
    return (
        <Drawer
            {...props}
            isOpen={isOpen}
            onClose={onClose}
            position={position}
            backdrop={backdrop}
            container={container}
            mobile={mobile}
            aria-labelledby='drawer-title'
        >
            <StyledContent>
                <WrT font='Header/H6'>{title}</WrT>
                <DrawerContent style={{ width: 550, maxWidth: 550, padding: 0 }}>{children}</DrawerContent>
            </StyledContent>
        </Drawer>
    );
};
