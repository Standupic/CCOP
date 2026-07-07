import type { HorizontalTabsProps } from '@admiral-ds/react-ui';
import { HorizontalTabs } from '@admiral-ds/react-ui';
import React, { useCallback, useMemo } from 'react';
import { useState } from 'react';

import type { WrHorizontalTabProps } from './WrHorizontalTab';
import { WrHorizontalTab } from './WrHorizontalTab';

type WrHorizontalTabsProps = Omit<HorizontalTabsProps, 'renderTab' | 'tabIsDisabled' | 'tabsId'> & {
    tabs: WrHorizontalTabProps[];
    onSelectTab?: (tabId: string) => void;
};

export const WrHorizontalTabs = ({
    dimension = 'l',
    showUnderline = true,
    defaultSelectedTabId = '0',
    tabs,
    onSelectTab,
    ...props
}: WrHorizontalTabsProps): JSX.Element => {
    const [selectedTab, setSelectedTab] = useState<string | undefined>(defaultSelectedTabId);
    const handleSelectTab = (tabId: string) => {
        onSelectTab?.(tabId);
        setSelectedTab(tabId);
    };

    const tabsMap = useMemo(() => {
        return tabs.map((tab) => {
            return tab.tabId;
        });
    }, [tabs]);

    const tabIsDisabled = (tabId: string) => {
        const currentTab = tabs.find((tab) => tab.tabId === tabId);
        return !!currentTab?.disabled;
    };

    const renderTab = useCallback(
        (tabId: string, selected?: boolean, onSelectTab?: (tabId: string) => void) => {
            const currentTab = tabs.find((tab) => tab.tabId === tabId);
            const text = currentTab?.text || '';
            const disabled = !!currentTab?.disabled;
            const badge = currentTab?.badge;
            const icon = currentTab?.icon;
            return (
                <WrHorizontalTab
                    dimension={dimension}
                    tabId={tabId}
                    text={text}
                    badge={badge}
                    icon={icon}
                    key={tabId}
                    selected={selected}
                    disabled={disabled}
                    onSelectTab={onSelectTab}
                />
            );
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [dimension, tabs, selectedTab]
    );

    return (
        <HorizontalTabs
            {...props}
            showUnderline={showUnderline}
            selectedTabId={selectedTab}
            defaultSelectedTabId={defaultSelectedTabId}
            onSelectTab={handleSelectTab}
            tabsId={tabsMap}
            renderTab={renderTab}
            tabIsDisabled={tabIsDisabled}
        />
    );
};
