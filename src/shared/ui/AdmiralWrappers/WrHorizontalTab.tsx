import type { HorizontalTabProps } from '@admiral-ds/react-ui';
import { HorizontalTab, TabBadge, TabIcon, TabText } from '@admiral-ds/react-ui';
import type { ReactNode } from 'react';
import React from 'react';
import { forwardRef } from 'react';

export interface WrHorizontalTabProps extends HorizontalTabProps {
    text: string;
    tabId: string;
    badge?: number;
    disabled?: boolean;
    icon?: ReactNode;
}

export const WrHorizontalTab = forwardRef<HTMLButtonElement, WrHorizontalTabProps>(
    (
        { dimension = 'l', disabled, selected, onSelectTab, tabId, text, icon, badge, ...props }: WrHorizontalTabProps,
        ref
    ) => {
        return (
            <HorizontalTab
                {...props}
                ref={ref}
                tabId={tabId}
                dimension={dimension}
                disabled={disabled}
                selected={selected}
                onSelectTab={onSelectTab}
            >
                {icon && (
                    <TabIcon $dimension={dimension} $disabled={disabled}>
                        {icon}
                    </TabIcon>
                )}
                <TabText>{text}</TabText>
                {badge && (
                    <TabBadge disabled={disabled} selected={selected}>
                        {badge}
                    </TabBadge>
                )}
            </HorizontalTab>
        );
    }
);
