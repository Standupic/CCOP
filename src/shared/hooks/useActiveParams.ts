import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface ActiveTab {
    activeTab: string;
    setActiveTab: (tabName: string) => undefined;
}

interface ActiveModal {
    activeModal: string;
    setActiveModal: (modalName: string) => undefined;
}

export function useActiveParams(defaultTab = '', defaultModal = ''): ActiveTab & ActiveModal {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(searchParams.get('activeTab') ?? defaultTab);

    const [activeModal, setActiveModal] = useState(searchParams.get('activeModal') ?? defaultModal);

    return {
        activeTab,
        setActiveTab: (tabName: string) => {
            setActiveTab(tabName);
            searchParams.set('activeTab', tabName);
            setSearchParams(searchParams.toString());
            navigate(window.location);
        },
        activeModal,
        setActiveModal: (modal: string) => {
            setActiveModal(modal);
            searchParams.set('activeModal', modal);
            setSearchParams(searchParams.toString());
            navigate(window.location);
        },
    };
}
