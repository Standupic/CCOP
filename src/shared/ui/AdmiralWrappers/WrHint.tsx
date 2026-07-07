import type { HintProps } from '@admiral-ds/react-ui';
import { Hint } from '@admiral-ds/react-ui';
import React from 'react';

export const WrHint: React.FC<Omit<HintProps, 'visible' | 'renderContent'> & { text: string }> = ({
    children,
    text,
    ...props
}) => {
    const [visible, setVisible] = React.useState(false);
    const handleVisibilityChange = (visible: boolean) => setVisible(visible);
    return (
        <Hint {...props} renderContent={() => text} visible={visible} onVisibilityChange={handleVisibilityChange}>
            {children}
        </Hint>
    );
};
